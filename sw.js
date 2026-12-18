// The Chet - service worker.
// It only exists so notifications work on phones and in the background. It caches nothing,
// so the page always updates normally.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Tapping a notification brings the chat back to the front (or opens it if it was closed).
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if ('focus' in c) return c.focus();
    }
    return self.clients.openWindow('/');
  })());
});
