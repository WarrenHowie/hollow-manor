/**
 * Shared ICE server list combining mainland-China-accessible public STUN nodes
 * with global fallbacks so WebRTC P2P DataChannel & 3D spatial voice can punch
 * through NAT both with and without a proxy.
 */
export const SHARED_ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.miwifi.com:3478' },
  { urls: 'stun:stun.qq.com:3478' },
  { urls: 'stun:stun.chat.bilibili.com:3478' },
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];
