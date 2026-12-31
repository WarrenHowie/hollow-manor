import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
};

const ROOM_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const MAX_ROOMS = 200;
const MAX_CLIENTS = 600;
const ROOM_IDLE_TTL_MS = 30 * 60 * 1000;
const MAX_WS_PAYLOAD_BYTES = 32 * 1024;
const HEARTBEAT_INTERVAL_MS = 25_000;
const MAX_MISSED_PONGS = 4;
const WS_RATE_LIMIT_PER_SEC = 120;
const WS_RATE_BURST = 180;
const ROOM_CREATE_COOLDOWN_MS = 500;

const ALLOWED_GAME_EVENT_KINDS = new Set([
  'door_set',
  'drawer_set',
  'item_pickup',
  'item_pickup_denied',
  'item_drop',
  'crate_open',
  'breaker_fuse',
  'breaker_power',
  'exit_chain',
  'exit_unlock',
  'exit_escape',
  'bookcase_set',
  'secret_door_set',
  'boarded_break',
  'chute_use',
  'steam_valve_shut',
  'sewer_gate_unlock',
  'sewer_grate_break',
  'well_raise',
  'safe_open',
  'plank_bridge_place',
  'display_case_break',
  'courtyard_progress',
  'alarm_deploy',
  'weapon_fire',
  'weapon_stun_stalker',
  'sound_event',
  'stalker_footstep',
  'player_downed',
  'revive_request',
  'player_revived',
  'team_wiped',
  'quick_ping',
  'voice_shout',
  'versus_slash',
  'versus_hit',
  'versus_hide_check',
  'versus_killed',
  'versus_sense_pulse',
]);

const HOST_ONLY_GAME_EVENTS = new Set([
  'item_pickup_denied',
  'stalker_footstep',
  'player_downed',
  'player_revived',
  'team_wiped',
]);

const VERSUS_STALKER_ONLY_EVENTS = new Set([
  'versus_slash',
  'versus_hit',
  'versus_hide_check',
  'versus_killed',
  'versus_sense_pulse',
]);

function consumeRateToken(meta) {
  const now = Date.now();
  const elapsedSec = Math.max(0, (now - meta.rateLastRefillAt) / 1000);
  meta.rateTokens = Math.min(WS_RATE_BURST, meta.rateTokens + elapsedSec * WS_RATE_LIMIT_PER_SEC);
  meta.rateLastRefillAt = now;
  if (meta.rateTokens < 1) {
    return false;
  }
  meta.rateTokens -= 1;
  return true;
}

/** @type {Map<string, any>} */
const rooms = new Map();
/** @type {Map<WebSocket, { peerId: string, roomCode: string | null, isAlive: boolean }>} */
const clients = new Map();

function sanitizeName(raw, fallback) {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw.trim().replace(/[\r\n\t<>]/g, '').slice(0, 16);
  return cleaned.length > 0 ? cleaned : fallback;
}

function generateRoomCode() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    let code = '';
    const bytes = crypto.randomBytes(4);
    for (let i = 0; i < 4; i += 1) {
      code += ROOM_CODE_ALPHABET[bytes[i] % ROOM_CODE_ALPHABET.length];
    }
    if (!rooms.has(code)) {
      return code;
    }
  }
  let fallback = crypto.randomBytes(3).toString('hex').toUpperCase().slice(0, 6);
  while (rooms.has(fallback)) {
    fallback = crypto.randomBytes(3).toString('hex').toUpperCase().slice(0, 6);
  }
  return fallback;
}

function sendJson(ws, payload) {
  if (!ws || ws.readyState !== WebSocket.OPEN) return;
  try {
    ws.send(JSON.stringify(payload));
  } catch {
    // Ignore write errors on closing sockets
  }
}

function serializeMembers(room) {
  const members = [];
  if (room.host) {
    members.push({
      peerId: room.host.peerId,
      name: room.host.name,
      role: 'host',
    });
  }
  if (room.guest) {
    members.push({
      peerId: room.guest.peerId,
      name: room.guest.name,
      role: 'guest',
    });
  }
  return members;
}

function getOtherPeer(room, peerId) {
  if (room.host && room.host.peerId === peerId) return room.guest;
  if (room.guest && room.guest.peerId === peerId) return room.host;
  return null;
}

function removeClientFromRoom(ws, reason = 'left') {
  const meta = clients.get(ws);
  if (!meta || !meta.roomCode) return;

  const room = rooms.get(meta.roomCode);
  const peerId = meta.peerId;
  meta.roomCode = null;

  if (!room) return;
  room.lastActivityAt = Date.now();

  const wasHost = room.host && room.host.peerId === peerId;
  const wasGuest = room.guest && room.guest.peerId === peerId;

  if (wasHost) {
    const remainingGuest = room.guest;
    room.host = null;
    if (remainingGuest) {
      // Promote remaining guest to host and return room to lobby cleanly
      room.host = remainingGuest;
      room.guest = null;
      room.phase = 'lobby';
      sendJson(remainingGuest.ws, {
        type: 'peer_left',
        peerId,
        reason,
        promotedToHost: true,
        members: serializeMembers(room),
      });
    } else {
      rooms.delete(room.code);
    }
  } else if (wasGuest) {
    const remainingHost = room.host;
    room.guest = null;
    if (remainingHost) {
      sendJson(remainingHost.ws, {
        type: 'peer_left',
        peerId,
        reason,
        promotedToHost: false,
        members: serializeMembers(room),
      });
    } else {
      rooms.delete(room.code);
    }
  }
}

function gcStaleRooms() {
  const now = Date.now();
  for (const [code, room] of rooms.entries()) {
    const hasOpenHost = room.host && room.host.ws.readyState === WebSocket.OPEN;
    const hasOpenGuest = room.guest && room.guest.ws.readyState === WebSocket.OPEN;
    if ((!hasOpenHost && !hasOpenGuest) || now - room.lastActivityAt > ROOM_IDLE_TTL_MS) {
      if (hasOpenHost) {
        sendJson(room.host.ws, { type: 'room_error', message: '房间长时间无操作已关闭' });
        const hostMeta = clients.get(room.host.ws);
        if (hostMeta) hostMeta.roomCode = null;
      }
      if (hasOpenGuest) {
        sendJson(room.guest.ws, { type: 'room_error', message: '房间长时间无操作已关闭' });
        const guestMeta = clients.get(room.guest.ws);
        if (guestMeta) guestMeta.roomCode = null;
      }
      rooms.delete(code);
    }
  }
}

function handleWsMessage(ws, rawData) {
  const meta = clients.get(ws);
  if (!meta) return;
  if (!consumeRateToken(meta)) {
    return;
  }

  let msg;
  try {
    const text = typeof rawData === 'string' ? rawData : rawData.toString('utf8');
    msg = JSON.parse(text);
  } catch {
    return;
  }

  if (!msg || typeof msg.type !== 'string') return;

  switch (msg.type) {
    case 'ping': {
      sendJson(ws, { type: 'pong', ts: typeof msg.ts === 'number' ? msg.ts : Date.now() });
      return;
    }

    case 'create_room': {
      const now = Date.now();
      if (now - meta.lastCreateRoomAt < ROOM_CREATE_COOLDOWN_MS) {
        sendJson(ws, { type: 'room_error', message: '操作过于频繁，请稍后再试' });
        return;
      }
      meta.lastCreateRoomAt = now;
      removeClientFromRoom(ws, 'switched');
      gcStaleRooms();

      if (rooms.size >= MAX_ROOMS) {
        sendJson(ws, { type: 'room_error', message: '当前在线房间已满，请稍后再试' });
        return;
      }

      const code = generateRoomCode();
      const name = sanitizeName(msg.name, '房主');
      const voiceAttractsStalker =
        typeof msg.voiceAttractsStalker === 'boolean' ? msg.voiceAttractsStalker : true;
      const matchMode = msg.matchMode === 'versus' ? 'versus' : 'coop';
      const stalkerSeat = msg.stalkerSeat === 'guest' ? 'guest' : 'host';

      const room = {
        code,
        host: { ws, peerId: meta.peerId, name },
        guest: null,
        phase: 'lobby',
        seed: 0,
        voiceAttractsStalker,
        matchMode,
        stalkerSeat,
        createdAt: Date.now(),
        lastActivityAt: Date.now(),
      };
      rooms.set(code, room);
      meta.roomCode = code;

      sendJson(ws, {
        type: 'room_created',
        code,
        peerId: meta.peerId,
        role: 'host',
        members: serializeMembers(room),
        voiceAttractsStalker: room.voiceAttractsStalker,
        matchMode: room.matchMode,
        stalkerSeat: room.stalkerSeat,
      });
      return;
    }

    case 'join_room': {
      const code =
        typeof msg.code === 'string' ? msg.code.trim().toUpperCase().slice(0, 8) : '';
      if (!code) {
        sendJson(ws, { type: 'room_error', message: '请输入 4 位房间码' });
        return;
      }

      if (meta.roomCode === code) {
        sendJson(ws, { type: 'room_error', message: `你已在房间 ${code} 中` });
        return;
      }

      const initialRoom = rooms.get(code);
      if (!initialRoom || !initialRoom.host) {
        sendJson(ws, { type: 'room_error', message: `未找到房间 ${code}，请检查房间码` });
        return;
      }
      if (initialRoom.host.peerId === meta.peerId) {
        sendJson(ws, { type: 'room_error', message: `你已是房间 ${code} 的房主` });
        return;
      }
      if (initialRoom.guest && initialRoom.guest.peerId !== meta.peerId) {
        sendJson(ws, { type: 'room_error', message: `房间 ${code} 已满（最多 2 人）` });
        return;
      }
      if (initialRoom.phase !== 'lobby') {
        sendJson(ws, { type: 'room_error', message: `房间 ${code} 对局已开始，请等待房主返回大厅` });
        return;
      }

      removeClientFromRoom(ws, 'switched');
      // Re-fetch after leaving previous room to prevent dereferencing a deleted/mutated room
      const room = rooms.get(code);
      if (!room || !room.host) {
        sendJson(ws, { type: 'room_error', message: `房间 ${code} 已关闭` });
        return;
      }
      if (room.guest && room.guest.peerId !== meta.peerId) {
        sendJson(ws, { type: 'room_error', message: `房间 ${code} 已满（最多 2 人）` });
        return;
      }

      const name = sanitizeName(msg.name, '队友');
      room.guest = { ws, peerId: meta.peerId, name };
      room.lastActivityAt = Date.now();
      meta.roomCode = code;

      const members = serializeMembers(room);
      sendJson(ws, {
        type: 'room_joined',
        code,
        peerId: meta.peerId,
        role: 'guest',
        members,
        phase: room.phase,
        seed: room.seed,
        voiceAttractsStalker: room.voiceAttractsStalker,
        matchMode: room.matchMode,
        stalkerSeat: room.stalkerSeat,
      });
      sendJson(room.host.ws, {
        type: 'peer_joined',
        peerId: meta.peerId,
        name,
        members,
      });
      return;
    }

    case 'leave_room': {
      removeClientFromRoom(ws, 'left');
      sendJson(ws, { type: 'room_left' });
      return;
    }

    case 'set_room_options': {
      if (!meta.roomCode) return;
      const room = rooms.get(meta.roomCode);
      if (!room || !room.host || room.host.peerId !== meta.peerId) {
        sendJson(ws, { type: 'room_error', message: '只有房主可以修改房间设置' });
        return;
      }

      if (typeof msg.voiceAttractsStalker === 'boolean') {
        room.voiceAttractsStalker = msg.voiceAttractsStalker;
      }
      if (msg.matchMode === 'coop' || msg.matchMode === 'versus') {
        room.matchMode = msg.matchMode;
      }
      if (msg.stalkerSeat === 'host' || msg.stalkerSeat === 'guest') {
        room.stalkerSeat = msg.stalkerSeat;
      }
      room.lastActivityAt = Date.now();

      const payload = {
        type: 'room_options',
        voiceAttractsStalker: room.voiceAttractsStalker,
        matchMode: room.matchMode,
        stalkerSeat: room.stalkerSeat,
      };
      sendJson(room.host.ws, payload);
      if (room.guest) sendJson(room.guest.ws, payload);
      return;
    }

    case 'start_match': {
      if (!meta.roomCode) return;
      const room = rooms.get(meta.roomCode);
      if (!room || !room.host || room.host.peerId !== meta.peerId) {
        sendJson(ws, { type: 'room_error', message: '只有房主可以开始游戏' });
        return;
      }
      if (!room.guest && !msg.allowSolo) {
        sendJson(ws, { type: 'room_error', message: '请等待好友加入房间后再开始' });
        return;
      }

      const seed =
        typeof msg.seed === 'number' && Number.isFinite(msg.seed)
          ? Math.floor(Math.abs(msg.seed)) % 2147483647
          : Math.floor(Math.random() * 1_000_000_000);
      room.seed = seed;
      room.phase = 'playing';
      room.lastActivityAt = Date.now();

      const payload = {
        type: 'match_start',
        code: room.code,
        seed: room.seed,
        voiceAttractsStalker: room.voiceAttractsStalker,
        matchMode: room.matchMode,
        stalkerSeat: room.stalkerSeat,
        members: serializeMembers(room),
      };
      sendJson(room.host.ws, payload);
      if (room.guest) sendJson(room.guest.ws, payload);
      return;
    }

    case 'return_to_lobby': {
      if (!meta.roomCode) return;
      const room = rooms.get(meta.roomCode);
      if (!room || !room.host || room.host.peerId !== meta.peerId) {
        sendJson(ws, { type: 'room_error', message: '只有房主可以返回房间大厅' });
        return;
      }

      room.phase = 'lobby';
      room.lastActivityAt = Date.now();
      const payload = {
        type: 'returned_to_lobby',
        members: serializeMembers(room),
      };
      sendJson(room.host.ws, payload);
      if (room.guest) sendJson(room.guest.ws, payload);
      return;
    }

    case 'rtc_signal': {
      if (!meta.roomCode) return;
      const room = rooms.get(meta.roomCode);
      if (!room) return;
      room.lastActivityAt = Date.now();

      const target = getOtherPeer(room, meta.peerId);
      if (!target) return;

      sendJson(target.ws, {
        type: msg.type,
        fromPeerId: meta.peerId,
        payload: msg.payload,
      });
      return;
    }

    case 'player_pose':
    case 'world_state':
    case 'game_event': {
      if (!meta.roomCode) return;
      const room = rooms.get(meta.roomCode);
      if (!room || room.phase !== 'playing') return;

      const isSenderHost = Boolean(room.host && room.host.peerId === meta.peerId);
      if (msg.type === 'world_state' && !isSenderHost) {
        return;
      }

      if (msg.type === 'game_event') {
        const payload = msg.payload;
        if (!payload || typeof payload !== 'object' || typeof payload.kind !== 'string') {
          return;
        }
        if (!ALLOWED_GAME_EVENT_KINDS.has(payload.kind)) {
          return;
        }
        if (HOST_ONLY_GAME_EVENTS.has(payload.kind) && !isSenderHost) {
          return;
        }
        if (VERSUS_STALKER_ONLY_EVENTS.has(payload.kind)) {
          if (room.matchMode !== 'versus') return;
          const senderSeat = isSenderHost ? 'host' : 'guest';
          if (senderSeat !== room.stalkerSeat) return;
        }
      }

      room.lastActivityAt = Date.now();

      const target = getOtherPeer(room, meta.peerId);
      if (!target) return;

      sendJson(target.ws, {
        type: msg.type,
        fromPeerId: meta.peerId,
        payload: msg.payload,
      });
      return;
    }
  }
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', 'http://localhost');

  // Lightweight health & active room count endpoint (CORS-friendly)
  if (reqUrl.pathname === '/api/health') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store',
    });
    res.end(
      JSON.stringify({
        ok: true,
        rooms: rooms.size,
        uptimeSec: Math.floor(process.uptime()),
      })
    );
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let reqPath = decodeURIComponent(reqUrl.pathname);
  if (reqPath === '/') reqPath = '/index.html';

  const safePath = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let filePath = path.join(distDir, safePath);

  if (!filePath.startsWith(distDir)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = reqPath.startsWith('/assets/')
    ? 'public, max-age=31536000, immutable'
    : 'no-cache';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('Internal Server Error');
  });
  stream.pipe(res);
});

const wss = new WebSocketServer({
  server,
  path: '/ws',
  maxPayload: MAX_WS_PAYLOAD_BYTES,
  perMessageDeflate: false,
});

wss.on('connection', (ws) => {
  if (clients.size >= MAX_CLIENTS) {
    ws.close(1013, 'Server busy');
    return;
  }
  const peerId = `p_${crypto.randomBytes(6).toString('hex')}`;
  const now = Date.now();
  clients.set(ws, {
    peerId,
    roomCode: null,
    missedPongs: 0,
    rateTokens: WS_RATE_BURST,
    rateLastRefillAt: now,
    lastCreateRoomAt: 0,
  });

  sendJson(ws, { type: 'welcome', peerId });

  ws.on('pong', () => {
    const meta = clients.get(ws);
    if (meta) meta.missedPongs = 0;
  });

  ws.on('message', (data) => {
    const meta = clients.get(ws);
    if (meta) meta.missedPongs = 0;
    try {
      handleWsMessage(ws, data);
    } catch (err) {
      console.error('WS message handling error:', err);
      sendJson(ws, { type: 'room_error', message: '服务器处理请求异常，请重试' });
    }
  });

  ws.on('close', () => {
    removeClientFromRoom(ws, 'disconnected');
    clients.delete(ws);
  });

  ws.on('error', () => {
    removeClientFromRoom(ws, 'error');
    clients.delete(ws);
  });
});

const heartbeatTimer = setInterval(() => {
  for (const [ws, meta] of clients.entries()) {
    if (meta.missedPongs >= MAX_MISSED_PONGS) {
      removeClientFromRoom(ws, 'timeout');
      clients.delete(ws);
      ws.terminate();
      continue;
    }
    meta.missedPongs += 1;
    try {
      ws.ping();
    } catch {
      ws.terminate();
    }
  }
  gcStaleRooms();
}, HEARTBEAT_INTERVAL_MS);

wss.on('close', () => {
  clearInterval(heartbeatTimer);
});

const port = Number(process.env.PORT || 8080);
const bindAll = Boolean(process.env.K_SERVICE) || process.env.HOST === '0.0.0.0';
const host = bindAll ? '0.0.0.0' : '127.0.0.1';

server.listen(port, host, () => {
  console.log(`Hollow Manor HTTP + WS Room Server listening on http://${host}:${port}`);
});
