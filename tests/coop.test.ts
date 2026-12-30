import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { WebSocket } from 'ws';
import { lerpAngle, normalizeAngle } from '../src/core/math.ts';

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
