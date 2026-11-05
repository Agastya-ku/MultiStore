import ws from 'ws';
if (typeof globalThis !== 'undefined') {
  (globalThis as any).WebSocket = ws;
}
