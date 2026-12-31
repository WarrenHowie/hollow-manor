/**
 * Shared ICE server list combining mainland-China-accessible public STUN nodes
 * with global Cloudflare anycast so WebRTC P2P DataChannel & 3D spatial voice
 * punch through NAT cleanly without hanging on proxy-blocked STUN endpoints.
 */
export const SHARED_ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.miwifi.com:3478' },
  { urls: 'stun:stun.qq.com:3478' },
  { urls: 'stun:stun.chat.bilibili.com:3478' },
  { urls: 'stun:stun.cloudflare.com:3478' },
];

/**
 * Returns true if an ICE candidate string contains a public reflexive (srflx)
 * or relay (TURN) address needed for long-distance cross-NAT connectivity.
 */
export function isPublicIceCandidate(candidateLine: string): boolean {
  return /\btyp\s+(srflx|relay)\b/i.test(candidateLine);
}

/**
 * Returns true if an SDP string embeds at least one public (srflx/relay) candidate.
 */
export function sdpHasPublicIceCandidate(sdp: string): boolean {
  return /^a=candidate:.*\btyp\s+(srflx|relay)\b/im.test(sdp);
}
