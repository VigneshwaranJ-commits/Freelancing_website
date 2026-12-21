/* ==========================================================================
   Service Worker — Vigneshwaran J Portfolio PWA
   Provides full offline support for all pages, styles, scripts, icons & media
   ========================================================================== */

const CACHE_VERSION = 'vw-portfolio-v4';
const PRECACHE_NAME = `${CACHE_VERSION}-precache`;
const RUNTIME_NAME = `${CACHE_VERSION}-runtime`;

const PRECACHE_ASSETS = [
  './index.html',
  './about.html',
  './skills.html',
  './projects.html',
  './services.html',
  './contact.html',
  './manifest.webmanifest',
  './favicon.ico',
  './assets/css/style.css',
  './assets/js/main.js',
  './assets/images/about-laptop.jpg',
  './assets/images/hero-portrait.png',
  './assets/images/project-headphones.jpg',
  './assets/icons/favicon-16x16.png',
  './assets/icons/favicon-32x32.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192x192.png',
  './assets/icons/icon-512x512.png',
  './assets/icons/icon-maskable-512x512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PRECACHE_NAME).then(async (cache) => {
      await cache.addAll(PRECACHE_ASSETS);
      // Best-effort cache for root './' in addition to './index.html'
      try {
        await cache.add('./');
      } catch (_) {
        // Ignore if server redirects './' differently; navigation fallback covers it
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== PRECACHE_NAME && key !== RUNTIME_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

/**
 * Fetch with timeout so slow/lie-fi mobile networks fall back to cache quickly.
 */
function fetchWithTimeout(request, timeoutMs = 2500) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Network timeout')), timeoutMs);
    fetch(request)
      .then((response) => {
        clearTimeout(timer);
        resolve(response);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

async function handleNavigation(request) {
  const url = new URL(request.url);
  try {
    const networkResponse = await fetchWithTimeout(request, 2500);
    if (networkResponse && networkResponse.ok) {
      const cache = await caches.open(PRECACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (_) {
    // Offline or timed out — serve from precache
    const exactMatch = await caches.match(request, { ignoreSearch: true });
    if (exactMatch) return exactMatch;

    if (url.pathname.endsWith('/')) {
      const indexMatch = await caches.match('./index.html');
      if (indexMatch) return indexMatch;
    }

    // Try matching by filename (e.g. /subpath/about.html -> ./about.html)
    const fileName = url.pathname.split('/').pop();
    if (fileName) {
      const fileMatch = await caches.match(`./${fileName}`);
      if (fileMatch) return fileMatch;
    }

    return caches.match('./index.html');
  }
}

async function handleStaleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreSearch: false });

  const networkPromise = fetch(request)
    .then((response) => {
      if (response && (response.ok || response.type === 'opaque')) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    return cached;
  }

  const networkResponse = await networkPromise;
  if (networkResponse) {
    return networkResponse;
  }

  return new Response('', { status: 504, statusText: 'Offline' });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Navigation requests (HTML pages)
  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
    return;
  }

  // Same-origin static assets (CSS, JS, images, icons, manifest)
  if (url.origin === self.location.origin) {
    event.respondWith(handleStaleWhileRevalidate(request, PRECACHE_NAME));
    return;
  }

  // Google Fonts caching for offline typography fidelity
  if (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  ) {
    event.respondWith(handleStaleWhileRevalidate(request, RUNTIME_NAME));
  }
});
