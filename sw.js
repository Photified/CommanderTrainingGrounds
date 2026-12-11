// Restore the original bytes and content type for packed Forge assets.
const packedAssets = {
  "assets/cardset-BhEEMkxy.rkyv": {
    "file": "assets/cardset-BhEEMkxy.rkyv.packed",
    "type": "application/octet-stream"
  },
  "assets/forgeharness.js-BSPf_OlN.wasm": {
    "file": "assets/forgeharness.js-BSPf_OlN.wasm.packed",
    "type": "application/wasm"
  }
};
const base = new URL(self.registration.scope);
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== base.origin || event.request.method !== 'GET') return;
  event.respondWith((async () => {
    const key = url.pathname.startsWith(base.pathname) ? url.pathname.slice(base.pathname.length) : '';
    const packed = Object.hasOwn(packedAssets, key) ? packedAssets[key] : null;
    const response = await fetch(packed ? new URL(packed.file, base) : event.request);
    if (response.type === 'opaque' || response.type === 'opaqueredirect') return response;
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    headers.set('Cross-Origin-Resource-Policy', 'same-origin');
    let body = response.body;
    if (packed && response.ok && body) {
      headers.set('Content-Type', packed.type);
      headers.delete('Content-Length');
      headers.delete('Content-Encoding');
      headers.delete('ETag');
      body = body.pipeThrough(new DecompressionStream('gzip'));
    }
    return new Response(body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  })());
});
