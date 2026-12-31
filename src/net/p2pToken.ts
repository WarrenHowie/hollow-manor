import type { MultiplayerMatchMode } from '../core/types.ts';
import type { RoomRole } from './protocol.ts';

export interface P2PSignalTokenPayload {
  kind: 'offer' | 'answer';
  sdp: string;
  roomCode: string;
  name: string;
  peerId: string;
  matchMode?: MultiplayerMatchMode;
  stalkerSeat?: RoomRole;
  voiceAttractsStalker?: boolean;
}

interface CompactSignalWire {
  v: 1;
  k: 'o' | 'a';
  s: string;
  c: string;
  n: string;
  p: string;
  m?: 'c' | 'v';
  st?: 'h' | 'g';
  va?: 0 | 1;
}

const TOKEN_EXTRACT_RE = /(HM[OA][01]\.[A-Za-z0-9_-]{12,})/;

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(b64url: string): Uint8Array {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const mod = padded.length % 4;
  const full = mod === 0 ? padded : padded + '='.repeat(4 - mod);
  const binary = atob(full);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

async function compressDeflateRaw(data: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const cs = new CompressionStream('deflate-raw');
    const readPromise = new Response(cs.readable).arrayBuffer();
    const writer = cs.writable.getWriter();
    const writePromise = writer.write(new Uint8Array(data)).then(() => writer.close());
    const [buf] = await Promise.all([readPromise, writePromise]);
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

async function decompressDeflateRaw(data: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('当前浏览器不支持压缩口令解压');
  }
  const ds = new DecompressionStream('deflate-raw');
  const readPromise = new Response(ds.readable).arrayBuffer();
  const writer = ds.writable.getWriter();
  const writePromise = writer.write(new Uint8Array(data)).then(() => writer.close());
  const [buf] = await Promise.all([readPromise, writePromise]);
  return new Uint8Array(buf);
}

/**
 * Extracts a valid HMO/HMA P2P handshake token even if pasted inside surrounding chat
 * copy or wrapped inside an invite URL (`?p2p=HMO1...`).
 */
export function extractP2PToken(rawInput: string): string | null {
  if (!rawInput || typeof rawInput !== 'string') return null;
  const trimmed = rawInput.trim();
  const match = TOKEN_EXTRACT_RE.exec(trimmed);
  if (match) return match[1];
  try {
    const url = new URL(trimmed);
    const param = url.searchParams.get('p2p');
    if (param) {
      const m2 = TOKEN_EXTRACT_RE.exec(param);
      if (m2) return m2[1];
    }
  } catch {
    // Not a URL
  }
  return null;
}

export function isP2POfferToken(rawInput: string): boolean {
  const token = extractP2PToken(rawInput);
  return Boolean(token && token.startsWith('HMO'));
}

export function isP2PAnswerToken(rawInput: string): boolean {
  const token = extractP2PToken(rawInput);
  return Boolean(token && token.startsWith('HMA'));
}

export async function encodeP2PSignalToken(
  payload: P2PSignalTokenPayload,
  forceUncompressed = false,
): Promise<string> {
  const wire: CompactSignalWire = {
    v: 1,
    k: payload.kind === 'offer' ? 'o' : 'a',
    s: payload.sdp,
    c: payload.roomCode.slice(0, 6).toUpperCase(),
    n: payload.name.trim().slice(0, 14) || (payload.kind === 'offer' ? '房主' : '队友'),
    p: payload.peerId.slice(0, 24),
  };
  if (payload.matchMode) {
    wire.m = payload.matchMode === 'versus' ? 'v' : 'c';
  }
  if (payload.stalkerSeat) {
    wire.st = payload.stalkerSeat === 'guest' ? 'g' : 'h';
  }
  if (typeof payload.voiceAttractsStalker === 'boolean') {
    wire.va = payload.voiceAttractsStalker ? 1 : 0;
  }

  const rawBytes = new TextEncoder().encode(JSON.stringify(wire));
  const kindChar = payload.kind === 'offer' ? 'O' : 'A';

  if (!forceUncompressed) {
    const deflated = await compressDeflateRaw(rawBytes);
    if (deflated && deflated.length < rawBytes.length) {
      return `HM${kindChar}1.${bytesToBase64Url(deflated)}`;
    }
  }

  return `HM${kindChar}0.${bytesToBase64Url(rawBytes)}`;
}

export async function decodeP2PSignalToken(rawInput: string): Promise<P2PSignalTokenPayload> {
  const token = extractP2PToken(rawInput);
  if (!token) {
    throw new Error('口令格式无效，请完整复制好友发送的邀请/应答口令');
  }

  const prefix = token.slice(0, 4);
  const body = token.slice(5);
  const compressed = prefix[3] === '1';
  const expectedKind: 'offer' | 'answer' = prefix[2] === 'O' ? 'offer' : 'answer';

  let bytes: Uint8Array;
  try {
    const raw = base64UrlToBytes(body);
    bytes = compressed ? await decompressDeflateRaw(raw) : raw;
  } catch {
    throw new Error('口令内容损坏或不完整，请重新复制');
  }

  let parsed: Partial<CompactSignalWire>;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes)) as Partial<CompactSignalWire>;
  } catch {
    throw new Error('无法解析口令数据，请重新复制');
  }

  if (parsed.v !== 1 || typeof parsed.s !== 'string' || parsed.s.length < 20) {
    throw new Error('口令版本或内容无效');
  }
  const actualKind: 'offer' | 'answer' = parsed.k === 'a' ? 'answer' : 'offer';
  if (actualKind !== expectedKind) {
    throw new Error('口令类型不匹配');
  }

  return {
    kind: actualKind,
    sdp: parsed.s,
    roomCode: typeof parsed.c === 'string' && parsed.c ? parsed.c : 'P2P0',
    name: typeof parsed.n === 'string' && parsed.n ? parsed.n : actualKind === 'offer' ? '房主' : '队友',
    peerId: typeof parsed.p === 'string' && parsed.p ? parsed.p : `p2p_${Math.random().toString(16).slice(2, 10)}`,
    matchMode: parsed.m === 'v' ? 'versus' : 'coop',
    stalkerSeat: parsed.st === 'g' ? 'guest' : 'host',
    voiceAttractsStalker: parsed.va === undefined ? true : parsed.va === 1,
  };
}
