import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { WebSocket } from 'ws';
import { formatFloorLabel, lerpAngle, normalizeAngle } from '../src/core/math.ts';
import {
  decodeP2PSignalToken,
  encodeP2PSignalToken,
  extractP2PToken,
  isP2PAnswerToken,
  isP2POfferToken,
} from '../src/net/p2pToken.ts';
import {
  cameraYawToStalkerMeshYaw,
  describeSoundForStalker,
  evaluateStalkerSlashHit,
  evaluateWeaponShot,
} from '../src/gameplay/versusRules.ts';
import {
  adaptCopyForTouch,
  computeTouchLookDelta,
  mapTouchToStageAxes,
} from '../src/ui/touchHelpers.ts';
import { computeStageViewport } from '../src/app/viewport.ts';
import { createMatchQueries } from '../src/net/matchQueries.ts';
import { computeRemoteVoiceVolume } from '../src/net/SpatialVoiceChat.ts';
import { isPublicIceCandidate, sdpHasPublicIceCandidate } from '../src/net/iceServers.ts';
import { isWsDirectUpgradeSignal } from '../src/net/WebSocketCoopTransport.ts';
import { escapeHtml, formatDuration, stripFloorPrefix } from '../src/ui/hud/format.ts';
import type { ColliderBox } from '../src/core/types.ts';

function waitForHealth(port: number, timeoutMs = 8000): Promise<{ ok: boolean; rooms: number }> {
  const deadline = Date.now() + timeoutMs;
  return new Promise((resolve, reject) => {
    const attempt = async (): Promise<void> => {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/api/health`);
        if (res.ok) {
          resolve((await res.json()) as { ok: boolean; rooms: number });
          return;
        }
      } catch {
        // Retry until ready
      }
      if (Date.now() >= deadline) {
        reject(new Error(`Server did not become healthy on port ${port}`));
        return;
      }
      setTimeout(attempt, 120);
    };
    void attempt();
  });
}

class TestWsClient {
  public readonly ws: WebSocket;
  private readonly queue: Array<Record<string, unknown>> = [];
  private readonly waiters: Array<(msg: Record<string, unknown>) => void> = [];

  constructor(url: string) {
    this.ws = new WebSocket(url);
    this.ws.on('message', (data) => {
      const msg = JSON.parse(data.toString('utf8')) as Record<string, unknown>;
      const waiter = this.waiters.shift();
      if (waiter) {
        waiter(msg);
      } else {
        this.queue.push(msg);
      }
    });
  }

  public ready(): Promise<void> {
    if (this.ws.readyState === WebSocket.OPEN) return Promise.resolve();
    return new Promise((resolve, reject) => {
      this.ws.once('open', () => resolve());
      this.ws.once('error', (err) => reject(err));
    });
  }

  public send(data: Record<string, unknown>): void {
    this.ws.send(JSON.stringify(data));
  }

  public nextOfType(type: string, timeoutMs = 4000): Promise<Record<string, unknown>> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timeout waiting for WS message '${type}'`)), timeoutMs);
      const pull = (): void => {
        const queued = this.queue.shift();
        if (queued) {
          if (queued.type === type) {
            clearTimeout(timer);
            resolve(queued);
          } else {
            pull();
          }
          return;
        }
        this.waiters.push((msg) => {
          if (msg.type === type) {
            clearTimeout(timer);
            resolve(msg);
          } else {
            pull();
          }
        });
      };
      pull();
    });
  }

  public close(): void {
    try {
      this.ws.close();
    } catch {
      // Ignore
    }
  }
}

test('lerpAngle interpolates cleanly across the +/-PI wraparound seam', () => {
  const start = Math.PI - 0.1;
  const end = -Math.PI + 0.1;
  const mid = lerpAngle(start, end, 0.5);
  assert.ok(Math.abs(Math.abs(mid) - Math.PI) < 1e-6, `Expected near +/-PI, got ${mid}`);
  assert.ok(Math.abs(normalizeAngle(lerpAngle(0, Math.PI * 0.5, 0.5) - Math.PI * 0.25)) < 1e-6);
});

test('server.mjs WebSocket room lifecycle: create, join, start_match, relay, voice signal, host promotion', async () => {
  const port = 18089;
  const proc = spawn('node', ['server.mjs'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(port) },
    stdio: 'pipe',
  });

  let host: TestWsClient | null = null;
  let guest: TestWsClient | null = null;

  try {
    const health = await waitForHealth(port);
    assert.equal(health.ok, true);

    host = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    guest = new TestWsClient(`ws://127.0.0.1:${port}/ws`);

    await Promise.all([host.ready(), guest.ready()]);
    await host.nextOfType('welcome');
    await guest.nextOfType('welcome');

    // 1. Host creates room
    host.send({ type: 'create_room', name: '房主测试', voiceAttractsStalker: true });
    const created = await host.nextOfType('room_created');
    const code = String(created.code);
    assert.equal(code.length, 4);
    assert.equal(created.role, 'host');

    // 2. Guest joins room -> Host receives peer_joined
    guest.send({ type: 'join_room', code, name: '队友测试' });
    const [joined, peerJoined] = await Promise.all([
      guest.nextOfType('room_joined'),
      host.nextOfType('peer_joined'),
    ]);
    assert.equal(joined.role, 'guest');
    assert.equal((joined.members as unknown[]).length, 2);
    assert.equal((peerJoined.members as unknown[]).length, 2);

    // 3. WebRTC voice signaling relay
    host.send({ type: 'rtc_signal', payload: { signalType: 'voice_hello' } });
    const relayedSignal = await guest.nextOfType('rtc_signal');
    assert.equal((relayedSignal.payload as { signalType: string }).signalType, 'voice_hello');

    // 4. Host starts match -> both receive match_start with identical seed
    host.send({ type: 'start_match', seed: 123456 });
    const [hostStart, guestStart] = await Promise.all([
      host.nextOfType('match_start'),
      guest.nextOfType('match_start'),
    ]);
    assert.equal(hostStart.seed, 123456);
    assert.equal(guestStart.seed, 123456);

    // 5. Game event relay (door/item/revive)
    guest.send({ type: 'game_event', payload: { kind: 'door_set', doorId: 'door_1f_kitchen', open: true } });
    const relayedEvent = await host.nextOfType('game_event');
    assert.equal((relayedEvent.payload as { doorId: string }).doorId, 'door_1f_kitchen');

    // 6. Host disconnects -> Guest promoted to host cleanly
    host.close();
    const leftNotice = await guest.nextOfType('peer_left');
    assert.equal(leftNotice.promotedToHost, true);
  } finally {
    host?.close();
    guest?.close();
    proc.kill('SIGTERM');
    await new Promise((r) => setTimeout(r, 150));
  }
});

test('p2pToken encodes/decodes Option B offer & answer tokens cleanly including noisy chat copy & URLs', async () => {
  const sampleSdp = [
    'v=0',
    'o=- 524918230129384 2 IN IP4 127.0.0.1',
    's=-',
    't=0 0',
    'a=group:BUNDLE 0',
    'm=application 9 UDP/DTLS/SCTP webrtc-datachannel',
    'c=IN IP4 0.0.0.0',
    'a=ice-ufrag:AbCd',
    'a=ice-pwd:supersecretpassword123456',
    'a=candidate:1 1 udp 2122260223 192.168.1.5 54321 typ host',
    '',
  ].join('\r\n');

  const compressedOffer = await encodeP2PSignalToken({
    kind: 'offer',
    sdp: sampleSdp,
    roomCode: 'P2P8',
    name: '古宅房主',
    peerId: 'p2p_host_001',
    matchMode: 'versus',
    stalkerSeat: 'guest',
    voiceAttractsStalker: false,
  });
  assert.ok(compressedOffer.startsWith('HMO1.'), `Expected HMO1 prefix, got ${compressedOffer.slice(0, 8)}`);
  assert.equal(isP2POfferToken(compressedOffer), true);
  assert.equal(isP2PAnswerToken(compressedOffer), false);

  // Extract from surrounding WeChat-style message
  const chatMsg = `来空宅逃生开黑！直接复制整段： ${compressedOffer} （通道B免代理）`;
  assert.equal(extractP2PToken(chatMsg), compressedOffer);
  const decodedFromChat = await decodeP2PSignalToken(chatMsg);
  assert.equal(decodedFromChat.kind, 'offer');
  assert.equal(decodedFromChat.sdp, sampleSdp);
  assert.equal(decodedFromChat.roomCode, 'P2P8');
  assert.equal(decodedFromChat.name, '古宅房主');
  assert.equal(decodedFromChat.matchMode, 'versus');
  assert.equal(decodedFromChat.stalkerSeat, 'guest');
  assert.equal(decodedFromChat.voiceAttractsStalker, false);

  // Extract from invite URL query parameter
  const inviteUrl = `https://warrenhowie.github.io/hollow-manor/?channel=p2p&p2p=${encodeURIComponent(compressedOffer)}`;
  assert.equal(extractP2PToken(inviteUrl), compressedOffer);

  // Uncompressed fallback format (HMA0)
  const rawAnswer = await encodeP2PSignalToken(
    {
      kind: 'answer',
      sdp: sampleSdp,
      roomCode: 'P2P8',
      name: '直连好友',
      peerId: 'p2p_guest_002',
    },
    true,
  );
  assert.ok(rawAnswer.startsWith('HMA0.'));
  assert.equal(isP2PAnswerToken(rawAnswer), true);
  const decodedAnswer = await decodeP2PSignalToken(rawAnswer);
  assert.equal(decodedAnswer.kind, 'answer');
  assert.equal(decodedAnswer.name, '直连好友');
  assert.equal(decodedAnswer.sdp, sampleSdp);

  // Reject garbage input
  await assert.rejects(() => decodeP2PSignalToken('not-a-valid-token'));
});

test('server.mjs 1v1 Versus room options, seat swap, and match_start propagation', async () => {
  const port = 18090;
  const proc = spawn('node', ['server.mjs'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(port) },
    stdio: 'pipe',
  });

  let host: TestWsClient | null = null;
  let guest: TestWsClient | null = null;

  try {
    await waitForHealth(port);
    host = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    guest = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    await Promise.all([host.ready(), guest.ready()]);
    await Promise.all([host.nextOfType('welcome'), guest.nextOfType('welcome')]);

    host.send({
      type: 'create_room',
      name: '猎手房主',
      voiceAttractsStalker: true,
      matchMode: 'versus',
      stalkerSeat: 'host',
    });
    const created = await host.nextOfType('room_created');
    assert.equal(created.matchMode, 'versus');
    assert.equal(created.stalkerSeat, 'host');
    const code = String(created.code);

    guest.send({ type: 'join_room', code, name: '逃生者访客' });
    const [joined] = await Promise.all([
      guest.nextOfType('room_joined'),
      host.nextOfType('peer_joined'),
    ]);
    assert.equal(joined.matchMode, 'versus');
    assert.equal(joined.stalkerSeat, 'host');

    // Host swaps Stalker seat to guest
    host.send({ type: 'set_room_options', matchMode: 'versus', stalkerSeat: 'guest' });
    const [hostOpt, guestOpt] = await Promise.all([
      host.nextOfType('room_options'),
      guest.nextOfType('room_options'),
    ]);
    assert.equal(hostOpt.stalkerSeat, 'guest');
    assert.equal(guestOpt.stalkerSeat, 'guest');

    // Match start propagates versus mode & swapped seat
    host.send({ type: 'start_match', seed: 987654 });
    const [hostStart, guestStart] = await Promise.all([
      host.nextOfType('match_start'),
      guest.nextOfType('match_start'),
    ]);
    assert.equal(hostStart.matchMode, 'versus');
    assert.equal(hostStart.stalkerSeat, 'guest');
    assert.equal(guestStart.matchMode, 'versus');
    assert.equal(guestStart.stalkerSeat, 'guest');

    // Versus combat event relay
    guest.send({
      type: 'game_event',
      payload: { kind: 'versus_hit', remainingHp: 1, stalkerFacePos: { x: 0, y: 1.9, z: 0 } },
    });
    const relayedHit = await host.nextOfType('game_event');
    assert.equal((relayedHit.payload as { kind: string; remainingHp: number }).kind, 'versus_hit');
    assert.equal((relayedHit.payload as { remainingHp: number }).remainingHp, 1);
  } finally {
    host?.close();
    guest?.close();
    proc.kill('SIGTERM');
    await new Promise((r) => setTimeout(r, 150));
  }
});

test('1v1 Versus yaw mapping and slash hit validation respect range, cone, walls, and concealment', () => {
  // Camera yaw=0 looks toward -Z; Stalker mesh faces +Z at yaw=0 -> mesh yaw must be +/-PI
  assert.ok(Math.abs(Math.abs(cameraYawToStalkerMeshYaw(0)) - Math.PI) < 1e-6);
  // Camera yaw=PI/2 looks toward -X -> mesh yaw=-PI/2 (sin=-1, cos=0 -> -X)
  assert.ok(Math.abs(cameraYawToStalkerMeshYaw(Math.PI * 0.5) + Math.PI * 0.5) < 1e-6);

  const stalkerPos = { x: 0, y: 0, z: 0 };
  const stalkerEye = { x: 0, y: 1.9, z: 0 };
  const survivorInFront = { x: 0, y: 0, z: -1.6 };
  const survivorInFrontEye = { x: 0, y: 1.6, z: -1.6 };

  // Direct hit in front within range
  assert.equal(
    evaluateStalkerSlashHit(stalkerPos, stalkerEye, 0, survivorInFront, survivorInFrontEye, null, []),
    true,
  );

  // Blocked when survivor is hidden inside wardrobe, under antique bed, or under furniture
  assert.equal(
    evaluateStalkerSlashHit(stalkerPos, stalkerEye, 0, survivorInFront, survivorInFrontEye, 'wardrobe', []),
    false,
  );
  assert.equal(
    evaluateStalkerSlashHit(stalkerPos, stalkerEye, 0, survivorInFront, survivorInFrontEye, 'bed', []),
    false,
  );
  assert.equal(
    evaluateStalkerSlashHit(stalkerPos, stalkerEye, 0, survivorInFront, survivorInFrontEye, 'under_furniture', []),
    false,
  );

  // Missed when survivor is behind Stalker (looking toward -Z, survivor at +Z)
  assert.equal(
    evaluateStalkerSlashHit(stalkerPos, stalkerEye, 0, { x: 0, y: 0, z: 1.6 }, { x: 0, y: 1.6, z: 1.6 }, null, []),
    false,
  );

  // Missed when out of reach or on another floor
  assert.equal(
    evaluateStalkerSlashHit(stalkerPos, stalkerEye, 0, { x: 0, y: 0, z: -3.2 }, { x: 0, y: 1.6, z: -3.2 }, null, []),
    false,
  );
  assert.equal(
    evaluateStalkerSlashHit(stalkerPos, stalkerEye, 0, { x: 0, y: 4.0, z: -1.2 }, { x: 0, y: 5.6, z: -1.2 }, null, []),
    false,
  );

  // Blocked by wall collider between Stalker and Survivor
  const wall: ColliderBox = {
    id: 'test_wall',
    minX: -2,
    maxX: 2,
    minY: 0,
    maxY: 3.5,
    minZ: -0.9,
    maxZ: -0.7,
    blocksVision: true,
    enabled: true,
    tag: 'wall',
  };
  assert.equal(
    evaluateStalkerSlashHit(stalkerPos, stalkerEye, 0, survivorInFront, survivorInFrontEye, null, [wall]),
    false,
  );

  assert.equal(describeSoundForStalker('pry_crate'), '撬开木箱巨响');
  assert.equal(describeSoundForStalker('shotgun_blast'), '震耳猎枪枪声');
  assert.equal(describeSoundForStalker('chute_drop'), '布草滑道落地闷响');
  assert.equal(formatFloorLabel(0), 'B1');
  assert.equal(formatFloorLabel(3), '3F');
});

test('Stage 3 weapon shot evaluation validates crossbow precision/headshot, shotgun cone, and wall occlusion', () => {
  const shooterEye = { x: 0, y: 1.65, z: 0 };
  const targetFeet = { x: 0, y: 0, z: -6.0 };

  // Crossbow aimed directly at head (y=1.85 from y=1.65 at 6m)
  const headShot = evaluateWeaponShot(
    'crossbow',
    shooterEye,
    { x: 0, y: 1.85 - 1.65, z: -6.0 },
    targetFeet,
    [],
  );
  assert.equal(headShot.hitStalker, true);
  assert.equal(headShot.headshot, true);

  // Crossbow aimed at torso center (y=1.15) -> body hit, not headshot
  const bodyShot = evaluateWeaponShot(
    'crossbow',
    shooterEye,
    { x: 0.1, y: 1.15 - 1.65, z: -6.0 },
    targetFeet,
    [],
  );
  assert.equal(bodyShot.hitStalker, true);
  assert.equal(bodyShot.headshot, false);

  // Shotgun wide cone hits at 6m even with horizontal offset, but misses beyond maxRange (10.5m)
  const closeShotgun = evaluateWeaponShot(
    'shotgun',
    shooterEye,
    { x: 0.85, y: -0.35, z: -6.0 },
    targetFeet,
    [],
  );
  assert.equal(closeShotgun.hitStalker, true);
  const farShotgun = evaluateWeaponShot(
    'shotgun',
    shooterEye,
    { x: 0, y: 0, z: -1 },
    { x: 0, y: 0, z: -13.0 },
    [],
  );
  assert.equal(farShotgun.hitStalker, false);

  // Wall between shooter and target blocks both crossbow and shotgun
  const wall: ColliderBox = {
    id: 'shot_wall',
    minX: -2,
    maxX: 2,
    minY: 0,
    maxY: 3.5,
    minZ: -3.2,
    maxZ: -2.9,
    blocksVision: true,
    enabled: true,
    tag: 'wall',
  };
  assert.equal(
    evaluateWeaponShot('crossbow', shooterEye, { x: 0, y: 0.2, z: -6.0 }, targetFeet, [wall]).hitStalker,
    false,
  );
  assert.equal(
    evaluateWeaponShot('shotgun', shooterEye, { x: 0, y: -0.3, z: -6.0 }, targetFeet, [wall]).hitStalker,
    false,
  );
});

test('adaptCopyForTouch eliminates all desktop keyboard prompts cleanly for mobile players', () => {
  assert.equal(adaptCopyForTouch('[E] 拾取 保险丝'), '点击 拾取 保险丝');
  assert.equal(adaptCopyForTouch('[E] 推开房门'), '点击 推开房门');
  assert.equal(adaptCopyForTouch('[E] 钻入床底躲藏'), '点击 钻入床底躲藏');
  assert.equal(adaptCopyForTouch('背包已满（按 G 丢弃当前物品）'), '背包已满（点击丢弃当前物品）');
  assert.equal(adaptCopyForTouch('已躲入衣柜（按 E 走出，切勿发出声响）'), '已躲入衣柜（点击交互走出，切勿发出声响）');
  assert.equal(adaptCopyForTouch('已装入【保险丝】！再次按 E 拉下配电闸以升起 1F 防盗铁闸'), '已装入【保险丝】！再次点击交互拉下配电闸以升起 1F 防盗铁闸');
  assert.equal(adaptCopyForTouch('剩余 30 秒 · 按 E 立即救援'), '剩余 30 秒 · 点击交互立即救援');
  assert.equal(adaptCopyForTouch('[E] 蹲下钻入爬行暗道（也可按 C 蹲伏）'), '点击 蹲下钻入爬行暗道');
  assert.ok(!/\[[CEFGVRQB]\]|按\s*[CEFGVRQB]|左键\/空格/.test(adaptCopyForTouch('[C] 站立 · [F] 手电 · [左键/空格] 开火 · 按 C 蹲伏')));
  assert.ok(!/\[E\]|按\s*E|按\s*G|\[V\]|\[B\]/.test(adaptCopyForTouch('双人合作逃生开始！（按 V 开麦，按 B 切 3D/对讲）')));
});

test('server.mjs P0 regression: lone host self-joining own room code does not crash server & non-host gets error', async () => {
  const port = 18091;
  const proc = spawn('node', ['server.mjs'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(port) },
    stdio: 'pipe',
  });

  let host: TestWsClient | null = null;
  let guest: TestWsClient | null = null;

  try {
    await waitForHealth(port);
    host = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    await host.ready();
    await host.nextOfType('welcome');

    host.send({ type: 'create_room', name: '独占房主' });
    const created = await host.nextOfType('room_created');
    const code = String(created.code);

    // P0 regression: lone host sends join_room with their OWN room code -> must return room_error, NEVER crash!
    host.send({ type: 'join_room', code, name: '自连攻击' });
    const selfJoinErr = await host.nextOfType('room_error');
    assert.ok(String(selfJoinErr.message).includes(code));

    // Verify server process is still alive & healthy and room still accepts a legitimate guest
    const healthAfter = await waitForHealth(port);
    assert.equal(healthAfter.ok, true);
    assert.equal(healthAfter.rooms, 1);

    guest = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    await guest.ready();
    await guest.nextOfType('welcome');
    guest.send({ type: 'join_room', code, name: '正常队友' });
    const [joined] = await Promise.all([
      guest.nextOfType('room_joined'),
      host.nextOfType('peer_joined'),
    ]);
    assert.equal(joined.role, 'guest');

    // Non-host trying to mutate room options or return to lobby gets consistent room_error feedback
    guest.send({ type: 'set_room_options', matchMode: 'versus' });
    const optErr = await guest.nextOfType('room_error');
    assert.ok(String(optErr.message).includes('只有房主'));

    guest.send({ type: 'return_to_lobby' });
    const lobbyErr = await guest.nextOfType('room_error');
    assert.ok(String(lobbyErr.message).includes('只有房主'));
  } finally {
    host?.close();
    guest?.close();
    proc.kill('SIGTERM');
    await new Promise((r) => setTimeout(r, 150));
  }
});

test('computeTouchLookDelta scales smoothly with sensitivity and auto-acceleration', () => {
  const slowNoAccel = computeTouchLookDelta(6, 0, 844, 1.0, false);
  const slowAuto = computeTouchLookDelta(6, 0, 844, 1.0, true);
  const fastNoAccel = computeTouchLookDelta(40, 0, 844, 1.0, false);
  const fastAuto = computeTouchLookDelta(40, 0, 844, 1.0, true);

  // Slow drag remains precise; fast flick gets strong adaptive acceleration boost
  assert.ok(Math.abs(fastAuto.deltaYaw) > Math.abs(fastNoAccel.deltaYaw) * 1.45);
  assert.ok(Math.abs(slowAuto.deltaYaw) < Math.abs(slowNoAccel.deltaYaw) * 1.1);

  // Higher sensitivity scales linearly
  const doubleSens = computeTouchLookDelta(20, 10, 844, 2.0, false);
  const baseSens = computeTouchLookDelta(20, 10, 844, 1.0, false);
  assert.ok(Math.abs(doubleSens.deltaYaw - baseSens.deltaYaw * 2) < 1e-6);

  // Narrow portrait phone gets gentle viewport compensation when autoAccel is on
  const narrowPhone = computeTouchLookDelta(20, 0, 390, 1.0, true);
  const wideTablet = computeTouchLookDelta(20, 0, 1024, 1.0, true);
  assert.ok(Math.abs(narrowPhone.deltaYaw) > Math.abs(wideTablet.deltaYaw));
});

test('mapTouchToStageAxes maps portrait screen coordinates cleanly to +90deg forced-landscape axes', () => {
  // Normal (non-forced) passes through unchanged
  assert.deepEqual(mapTouchToStageAxes(14, -22, false), { x: 14, y: -22 });
  // Forced +90deg clockwise rotation: portrait +Y -> landscape +X; portrait +X -> landscape -Y (up/forward)
  assert.deepEqual(mapTouchToStageAxes(0, 30, true), { x: 30, y: 0 });
  assert.deepEqual(mapTouchToStageAxes(25, 0, true), { x: 0, y: -25 });
  assert.deepEqual(mapTouchToStageAxes(-18, 12, true), { x: 12, y: 18 });
});

test('Extracted pure modules: viewport forced-landscape, matchQueries & HUD formatting', () => {
  assert.deepEqual(computeStageViewport(390, 844, true), {
    forcedLandscape: true,
    stageW: 844,
    stageH: 390,
  });
  assert.deepEqual(computeStageViewport(844, 390, true), {
    forcedLandscape: false,
    stageW: 844,
    stageH: 390,
  });
  assert.deepEqual(computeStageViewport(1280, 760, false), {
    forcedLandscape: false,
    stageW: 1280,
    stageH: 760,
  });

  const q = createMatchQueries({
    getGameMode: () => 'versus',
    getRoomState: () => ({
      channel: 'ws',
      status: 'in_room',
      peerId: 'p1',
      roomCode: 'ABCD',
      role: 'guest',
      members: [
        { peerId: 'p0', name: 'Host', role: 'host' },
        { peerId: 'p1', name: 'Guest', role: 'guest' },
      ],
      voiceAttractsStalker: true,
      matchMode: 'versus',
      stalkerSeat: 'guest',
      inMatch: true,
      pingMs: 12,
      errorMessage: null,
      p2pStep: 'idle',
      p2pSignalToken: null,
    }),
  });
  assert.equal(q.isMultiplayerMatch(), true);
  assert.equal(q.isLocalVersusStalker(), true);
  assert.equal(q.isLocalVersusSurvivor(), false);
  assert.equal(q.getRemoteMember()?.peerId, 'p0');

  assert.equal(formatDuration(125), '02:05');
  assert.equal(stripFloorPrefix('B1 锅炉房', 0), '锅炉房');
  assert.equal(stripFloorPrefix('3F 配电室', 3), '配电室');
  assert.equal(escapeHtml('<script>"x"</script>'), '&lt;script&gt;&quot;x&quot;&lt;/script&gt;');
});

test('server.mjs security hardening: rejects unknown game_event kinds, lobby events, and forged role events', async () => {
  const port = 18094;
  const proc = spawn('node', ['server.mjs'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(port) },
    stdio: 'pipe',
  });

  let host: TestWsClient | null = null;
  let guest: TestWsClient | null = null;

  try {
    await waitForHealth(port);
    host = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    guest = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    await Promise.all([host.ready(), guest.ready()]);
    await host.nextOfType('welcome');
    await guest.nextOfType('welcome');

    host.send({ type: 'create_room', name: 'HostSec', matchMode: 'versus', stalkerSeat: 'host' });
    const created = await host.nextOfType('room_created');
    const code = String(created.code);

    guest.send({ type: 'join_room', code, name: 'GuestSec' });
    await Promise.all([guest.nextOfType('room_joined'), host.nextOfType('peer_joined')]);

    // 1. In lobby phase, forged game_event must NOT relay
    guest.send({ type: 'game_event', payload: { kind: 'exit_escape', actorName: 'GuestSec' } });
    // Start match so we move to playing phase
    host.send({ type: 'start_match', seed: 777 });
    await Promise.all([host.nextOfType('match_start'), guest.nextOfType('match_start')]);

    // 2. Survivor (guest) forging versus_killed / unknown kind / host-only player_downed must be dropped;
    //    only a legitimate door_set sent afterwards should arrive on host.
    guest.send({ type: 'game_event', payload: { kind: 'forged_hack_event' } });
    guest.send({
      type: 'game_event',
      payload: { kind: 'versus_killed', reason: 'slashed', stalkerFacePos: { x: 0, y: 1, z: 0 } },
    });
    guest.send({
      type: 'game_event',
      payload: { kind: 'player_downed', targetPeerId: 'x', stalkerFacePos: { x: 0, y: 1, z: 0 }, bleedoutSeconds: 45 },
    });
    guest.send({
      type: 'game_event',
      payload: { kind: 'door_set', doorId: 'door_1f_kitchen_foyer', open: true },
    });

    const received = await host.nextOfType('game_event');
    assert.equal(
      (received.payload as { kind: string }).kind,
      'door_set',
      'Forged lobby, unknown, stalker-only, and host-only events must all be blocked by server.mjs',
    );
  } finally {
    host?.close();
    guest?.close();
    proc.kill('SIGTERM');
    await new Promise((r) => setTimeout(r, 150));
  }
});

test('computeRemoteVoiceVolume preserves 3D proximity/floor attenuation and anti-echo ducking', () => {
  const base = {
    masterMuted: false,
    inPlayingMatch: true,
    voiceMode: 'spatial' as const,
    listenerPos: { x: 0, y: 1.6, z: 0 },
    listenerFloor: 1 as const,
    remotePos: { x: 1, y: 0, z: 0 },
    remoteFloor: 1 as const,
    localMicActive: false,
    localSpeakingLevel: 0,
  };

  assert.equal(computeRemoteVoiceVolume({ ...base, masterMuted: true }), 0);

  const nearSameFloor = computeRemoteVoiceVolume(base);
  const farSameFloor = computeRemoteVoiceVolume({ ...base, remotePos: { x: 14, y: 0, z: 0 } });
  const crossFloor = computeRemoteVoiceVolume({ ...base, remoteFloor: 2 });
  assert.ok(nearSameFloor > farSameFloor, 'Farther teammate must attenuate in spatial mode');
  assert.ok(nearSameFloor > crossFloor, 'Cross-floor teammate must attenuate in spatial mode');

  // Opening local mic caps headroom; speaking actively ducks remote playback to prevent speakerphone echo loops
  const micIdle = computeRemoteVoiceVolume({ ...base, localMicActive: true, localSpeakingLevel: 0 });
  const micSpeaking = computeRemoteVoiceVolume({ ...base, localMicActive: true, localSpeakingLevel: 0.45 });
  assert.ok(micIdle < nearSameFloor, 'Open local mic should leave AEC headroom below 1.0');
  assert.ok(micSpeaking < micIdle * 0.65, 'Active local speech should softly duck speaker playback');
});

test('Option A direct-upgrade signaling guard & Option B public ICE candidate detection', () => {
  // Option A direct P2P upgrade signals must be cleanly isolated from SpatialVoiceChat signals
  assert.equal(
    isWsDirectUpgradeSignal({ _dcUpgrade: true, dcSignalType: 'hello', peerId: 'p1' }),
    true,
  );
  assert.equal(
    isWsDirectUpgradeSignal({ _dcUpgrade: true, dcSignalType: 'offer', sdp: { type: 'offer', sdp: 'v=0' } }),
    true,
  );
  assert.equal(
    isWsDirectUpgradeSignal({ _dcUpgrade: true, dcSignalType: 'answer', sdp: { type: 'answer', sdp: 'v=0' } }),
    true,
  );
  assert.equal(
    isWsDirectUpgradeSignal({ _dcUpgrade: true, dcSignalType: 'ice', candidate: { candidate: '' } }),
    true,
  );
  assert.equal(isWsDirectUpgradeSignal({ signalType: 'voice_hello' }), false);
  assert.equal(isWsDirectUpgradeSignal({ signalType: 'offer', sdp: { type: 'offer', sdp: 'v=0' } }), false);
  assert.equal(isWsDirectUpgradeSignal({ _dcUpgrade: true, dcSignalType: 'unknown' }), false);
  assert.equal(isWsDirectUpgradeSignal(null), false);

  // Option B ICE gathering must distinguish LAN host candidates from public srflx/relay candidates
  const hostCand = 'candidate:1 1 udp 2122260223 192.168.1.5 54321 typ host generation 0';
  const mdnsCand = 'candidate:2 1 udp 2122260223 abcdef.local 54322 typ host generation 0';
  const srflxCand = 'candidate:3 1 udp 1686052607 112.64.10.22 61234 typ srflx raddr 192.168.1.5 rport 54321';
  const relayCand = 'candidate:4 1 udp 41885439 45.10.20.30 50000 typ relay raddr 112.64.10.22 rport 61234';
  assert.equal(isPublicIceCandidate(hostCand), false);
  assert.equal(isPublicIceCandidate(mdnsCand), false);
  assert.equal(isPublicIceCandidate(srflxCand), true);
  assert.equal(isPublicIceCandidate(relayCand), true);

  assert.equal(sdpHasPublicIceCandidate(`v=0\r\na=${hostCand}\r\n`), false);
  assert.equal(sdpHasPublicIceCandidate(`v=0\r\na=${hostCand}\r\na=${srflxCand}\r\n`), true);
});

test('server.mjs relays Option A direct-upgrade rtc_signal payloads verbatim in lobby', async () => {
  const port = 18096;
  const proc = spawn('node', ['server.mjs'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(port) },
    stdio: 'pipe',
  });

  let host: TestWsClient | null = null;
  let guest: TestWsClient | null = null;

  try {
    await waitForHealth(port);
    host = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    guest = new TestWsClient(`ws://127.0.0.1:${port}/ws`);
    await Promise.all([host.ready(), guest.ready()]);
    await host.nextOfType('welcome');
    await guest.nextOfType('welcome');

    host.send({ type: 'create_room', name: 'DirectHost' });
    const created = await host.nextOfType('room_created');
    const code = String(created.code);

    guest.send({ type: 'join_room', code, name: 'DirectGuest' });
    await Promise.all([guest.nextOfType('room_joined'), host.nextOfType('peer_joined')]);

    const upgradeOffer = { _dcUpgrade: true, dcSignalType: 'offer', sdp: { type: 'offer', sdp: 'v=0\r\n' } };
    host.send({ type: 'rtc_signal', payload: upgradeOffer });
    const relayed = await guest.nextOfType('rtc_signal');
    assert.deepEqual(relayed.payload, upgradeOffer);
    assert.equal(isWsDirectUpgradeSignal(relayed.payload), true);
  } finally {
    host?.close();
    guest?.close();
    proc.kill('SIGTERM');
    await new Promise((r) => setTimeout(r, 150));
  }
});
