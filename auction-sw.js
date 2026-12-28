/* 옥조각창작소 옥션 — 홈 화면 바로가기(PWA)용 초경량 서비스워커
   - 범위: /AUCTION.html (루트 sw.js·매니페스트와 분리)
   - 항상 네트워크 우선: AUCTION.html 업데이트가 캐시에 막히지 않도록
   - 오프라인일 때만 마지막으로 받은 AUCTION.html을 캐시에서 보여줌
   - 매니페스트·아이콘만 설치 시 미리 캐시, 그 외 요청은 가로채지 않음 */
const CACHE = 'auction-shell-v1';
const PAGE = new URL('./AUCTION.html', self.location.href).href;
const PAGE_PATH = new URL(PAGE).pathname;
const STATIC_ASSETS = ['./auction-manifest.json', './auction-icon-192.png', './auction-icon-512.png'];
const OFFLINE_HTML = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>옥조각창작소 옥션</title><style>html,body{height:100%;margin:0;background:#0f1412;color:#eef2ec;font-family:-apple-system,BlinkMacSystemFont,"Noto Sans KR",sans-serif;display:flex;align-items:center;justify-content:center;text-align:center}div{padding:24px}h2{font-size:17px;margin:0 0 8px;color:#ecd3a0}p{margin:0;font-size:13px;color:#93a39b;line-height:1.5}</style></head><body><div><h2>오프라인 상태예요</h2><p>인터넷에 연결된 뒤 다시 열어 주세요.</p></div></body></html>';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(STATIC_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.indexOf('auction-shell-') === 0 && k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  /* 페이지 이동: AUCTION.html만 네트워크 우선, 실패 시 캐시(없으면 오프라인 안내) */
  if (req.mode === 'navigate') {
    if (url.pathname !== PAGE_PATH) return;
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(PAGE, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(PAGE).then((hit) => hit || new Response(OFFLINE_HTML, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      })))
    );
    return;
  }

  /* 매니페스트·아이콘: 네트워크 우선, 실패 시 캐시 */
  if (STATIC_ASSETS.some((p) => url.pathname === new URL(p, self.location.href).pathname)) {
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req))
    );
  }
  /* 그 외 요청(파이어베이스 CDN 등)은 가로채지 않음 */
});
