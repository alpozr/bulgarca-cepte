import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';

const files = (await readdir('dist', { recursive:true, withFileTypes:true }))
  .filter(entry => entry.isFile() && entry.name !== 'sw.js')
  .map(entry => './' + entry.parentPath.slice(5) + (entry.parentPath === 'dist' ? '' : '/') + entry.name)
  .sort();
const hash = createHash('sha256');
for (const file of files) hash.update(file).update(await readFile(new URL('../dist/' + file, import.meta.url)));
const version = hash.digest('hex').slice(0, 16);

await writeFile('dist/sw.js', `
const scope = self.registration.scope;
const prefix = 'bulgarca-cepte:' + scope + ':';
const cacheName = prefix + '${version}';
const shell = new URL('./index.html', scope).href;
const urls = ${JSON.stringify(files)}.map(path => new URL(path, scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(urls)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== cacheName)
    .map(key => caches.delete(key)))));
});
async function cachedAsset(request) {
  const cache = await caches.open(cacheName);
  const saved = await cache.match(request.url);
  if (!saved) return fetch(request);
  const range = request.headers.get('Range');
  if (!range) return saved;
  const match = /^bytes=(\\d*)-(\\d*)$/.exec(range);
  const data = await saved.arrayBuffer();
  const length = data.byteLength;
  const invalid = () => new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + length } });
  if (!match || (!match[1] && !match[2])) return invalid();
  const start = match[1] ? Number(match[1]) : Math.max(0, length - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), length - 1) : length - 1;
  if (start >= length || end < start) return invalid();
  return new Response(data.slice(start, end + 1), { status:206, headers: {
    'Accept-Ranges':'bytes',
    'Content-Range':'bytes ' + start + '-' + end + '/' + length,
    'Content-Length':String(end - start + 1),
    'Content-Type':saved.headers.get('Content-Type') || 'audio/mpeg',
  } });
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(shell))
      .then(saved => saved || fetch(request)));
  } else if (urls.includes(request.url)) {
    event.respondWith(cachedAsset(request));
  }
});
`);
