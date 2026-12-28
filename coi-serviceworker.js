/*!
 * Adds the two headers that make the tutorial and playground pages cross-origin isolated.
 * WebContainers (the live code runner) need them, and GitHub Pages can't send them.
 *
 * Based on the idea of coi-serviceworker by Guido Zuidhof and contributors (MIT):
 * https://github.com/gzuidhof/coi-serviceworker
 *
 * Registered by `app/core/services/cross-origin-isolation.service.ts`.
 */

// Keep in sync with `LIVE_CODE_PATH` in `app/core/services/cross-origin-isolation.service.ts`.
const LIVE_CODE_PAGES = /^(tutorials|playground)(\/|$)/;

const scriptUrl = new URL(self.location.href);
const basePath = new URL('./', scriptUrl).pathname;
const embedderPolicy =
  scriptUrl.searchParams.get('coep') === 'credentialless' ? 'credentialless' : 'require-corp';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('fetch', (event) => {
  const {request} = event;
  const url = new URL(request.url);

  if (url.origin !== scriptUrl.origin || !url.pathname.startsWith(basePath)) {
    return;
  }

  const isLiveCodePage =
    request.mode === 'navigate' && LIVE_CODE_PAGES.test(url.pathname.slice(basePath.length));
  // An isolated page may only start workers which have the embedder policy too.
  const isWorker = request.destination === 'worker';

  // The browser handles everything else, as if there were no service worker.
  if (isLiveCodePage || isWorker) {
    event.respondWith(fetch(request).then(withIsolationHeaders));
  }
});

function withIsolationHeaders(response) {
  // Redirects are opaque here, the browser follows them with a new request.
  if (response.type === 'opaqueredirect' || response.type === 'error') {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Embedder-Policy', embedderPolicy);

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
