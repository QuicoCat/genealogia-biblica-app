// Separate installations on the same origin. Only the small shell changes with every build.
const ROOT = self.registration.scope;
const CACHE = ROOT + 'geracoes-dbec1fb4762f';
const MEDIA = ROOT + 'geracoes-media';
const FONTS = ROOT + 'geracoes-fontes';
// A manifest of content-addressed URLs, not a list of files to download.
const ASSETS = new Set(["./assets/faces.webp?v=33c87c11324e","./assets/genesis.webp?v=31c07b0ba04e","./assets/israel.webp?v=e283583a0716","./assets/disciples.webp?v=abeee8e5e4b9","./assets/scene.webp?v=16057ce754c3","./assets/atlas.webp?v=4758fd2830a4","./assets/lands.webp?v=ea7648f0053b","./assets/lands-height.png?v=44cc9759035a","./assets/levant.webp?v=51752c789bb9","./assets/levant-height.png?v=221d76580620","./assets/e-1000.webp?v=b328aafc9260","./assets/e-120.webp?v=817a4ea243c7","./assets/e-165.webp?v=dd2e100da933","./assets/e-168.webp?v=bfb0430f5e1d","./assets/e-1876.webp?v=69984eff865e","./assets/e-1914.webp?v=d1f05b908cbb","./assets/e-331.webp?v=7039032973cb","./assets/e-515.webp?v=1e825c2dd2f5","./assets/e-536.webp?v=43e8c4eb919a","./assets/e-537.webp?v=04366afd2352","./assets/e-539.webp?v=94d498ac72ab","./assets/e-607.webp?v=acf0553e49a5","./assets/e-63.webp?v=b1eaa58bb6f3","./assets/e-66.webp?v=c0f836e6a8e5","./assets/e-70.webp?v=ae90fd588d96","./assets/e-abraham-burial.webp?v=cb8a90bbab05","./assets/e-abyss.webp?v=aa09c779a2eb","./assets/e-acts.webp?v=fe7485c31310","./assets/e-adam.webp?v=33c6b7e28ab1","./assets/e-affliction.webp?v=781fb19340f4","./assets/e-almeida.webp?v=b82d1487a7c8","./assets/e-angels.webp?v=e7f10fb40aa5","./assets/e-apollos.webp?v=253e2c604d3c","./assets/e-armageddon.webp?v=679fb379159d","./assets/e-ascension.webp?v=6f568899288f","./assets/e-assyria.webp?v=f213c96d4f6d","./assets/e-babel.webp?v=ee50b1382e9a","./assets/e-babylon.webp?v=f224343b4dd6","./assets/e-baptism.webp?v=03da2d4be638","./assets/e-birth.webp?v=08143e04368c","./assets/e-burial.webp?v=d5b62edd5b59","./assets/e-bush.webp?v=bd2650d3a7dc","./assets/e-caesarea.webp?v=27bc331ebd86","./assets/e-caleb-hebron.webp?v=b014f5932df7","./assets/e-cana.webp?v=d88e85056bc7","./assets/e-canaan.webp?v=36109a463272","./assets/e-carchemish.webp?v=295e6a99cca1","./assets/e-coin.webp?v=67d7c96f6a83","./assets/e-complete.webp?v=dfe10ef1acdf","./assets/e-corinth.webp?v=adbe268f32b7","./assets/e-cornelius.webp?v=f56bc093494d","./assets/e-council.webp?v=92d0f190b286","./assets/e-covenant.webp?v=78081a5c8328","./assets/e-dan11.webp?v=0245a1ee1d94","./assets/e-dan2.webp?v=e38edcbc00d7","./assets/e-dan7.webp?v=eb675098d061","./assets/e-dan8.webp?v=30356e30c3dc","./assets/e-dan9.webp?v=182bd153cb52","./assets/e-day1.webp?v=1b1d188d1ab5","./assets/e-day2.webp?v=ebe0914aebdd","./assets/e-day3.webp?v=703b1da8afef","./assets/e-day4.webp?v=6c490906a884","./assets/e-day5.webp?v=dc37f403bb56","./assets/e-day6.webp?v=b6d476afb557","./assets/e-death.webp?v=315c75ede483","./assets/e-diadochi.webp?v=8d0fe13bf56d","./assets/e-egypt.webp?v=9a0f03a4e2d5","./assets/e-enoch.webp?v=e874e1aafe0f","./assets/e-entry.webp?v=1fa61e6be235","./assets/e-erasmus.webp?v=fb37cf08964e","./assets/e-esau-wives.webp?v=3b62b6fcdefe","./assets/e-esther.webp?v=495dc10b243e","./assets/e-ethiopian.webp?v=c2844b89327b","./assets/e-exile1.webp?v=d408e9df231b","./assets/e-exodus.webp?v=2085a88a1ec3","./assets/e-ezek21.webp?v=5e2bf354494d","./assets/e-ezek26.webp?v=de09ac7c0775","./assets/e-ezekiel-called.webp?v=c09abe5c6b8a","./assets/e-ezra.webp?v=a6c91832203b","./assets/e-first-disciples.webp?v=4df15bc003ec","./assets/e-fishermen.webp?v=7ec7617ff590","./assets/e-five-thousand.webp?v=f4a987c3d7cf","./assets/e-flood.webp?v=2026999d95a4","./assets/e-four-youths.webp?v=c34fcbcf283b","./assets/e-gedaliah.webp?v=bf71546bac15","./assets/e-genesis-written.webp?v=58a2233f58f8","./assets/e-gog.webp?v=eae189384878","./assets/e-golden-calf.webp?v=245ea8e3b3e4","./assets/e-gutenberg.webp?v=257b6554470e","./assets/e-haran.webp?v=d02a5adf924d","./assets/e-heavens.webp?v=6d99d0ddf688","./assets/e-hebron.webp?v=d46d56613749","./assets/e-huldah.webp?v=497e7c0c790a","./assets/e-isa-cyrus.webp?v=cb36635905fc","./assets/e-isa53.webp?v=a88c0df1bce4","./assets/e-isa7.webp?v=7fd52dbba7c4","./assets/e-isaac-born.webp?v=cb184b3939d8","./assets/e-isaac-burial.webp?v=e95906465cf2","./assets/e-isaac-marriage.webp?v=cb29bdac4355","./assets/e-isaac-promised.webp?v=9eaf06102412","./assets/e-isaiah-vision.webp?v=6df39581cf0b","./assets/e-ishmael-born.webp?v=513a2bae2922","./assets/e-jacob-israel.webp?v=46f0012a60f0","./assets/e-jairus.webp?v=b86aca7c5874","./assets/e-jehosheba.webp?v=fd3c9246a2b1","./assets/e-jer25.webp?v=9d259d754bbd","./assets/e-jeremiah-called.webp?v=709784f94f4f","./assets/e-jericho.webp?v=597b15470b25","./assets/e-jerusalem-siege.webp?v=742305d1a926","./assets/e-jerusalem.webp?v=ebacd5703ec4","./assets/e-joash-crown.webp?v=a7d1c993b681","./assets/e-joel.webp?v=ce97f689147b","./assets/e-john-born.webp?v=13d05a179718","./assets/e-joseph-born.webp?v=1151f3109629","./assets/e-joseph-exodus.webp?v=3fdb4deed6de","./assets/e-joshua-shechem.webp?v=359791788331","./assets/e-judges-book.webp?v=1e22efc7dd04","./assets/e-kings-books.webp?v=692d08f00bb1","./assets/e-land.webp?v=a20035e32bbd","./assets/e-law.webp?v=d0721546a484","./assets/e-lazarus.webp?v=4040d939a6f8","./assets/e-letters-corinth.webp?v=90984baad83a","./assets/e-luke.webp?v=acfa08e1f39c","./assets/e-luther.webp?v=ce0eca397102","./assets/e-lydia.webp?v=08e52e4b85b2","./assets/e-machpelah.webp?v=9b0f8aaae0a6","./assets/e-malachi.webp?v=2da91f46980d","./assets/e-malta.webp?v=1136f6a81ed9","./assets/e-manna.webp?v=e9f5b5ce1ac5","./assets/e-marry.webp?v=755d3c3b7aac","./assets/e-martha.webp?v=0870b3f91e58","./assets/e-matthew.webp?v=0ca6fb537b63","./assets/e-matthias.webp?v=82713bf2ab16","./assets/e-micah.webp?v=12c6ebf85e14","./assets/e-midian.webp?v=d579de7bc789","./assets/e-mission-three.webp?v=1c5f52ab9c2d","./assets/e-mission-two.webp?v=376a9ed52135","./assets/e-mission.webp?v=3751a0a73b1e","./assets/e-moriah.webp?v=934b1b038cac","./assets/e-moses-born.webp?v=66ebaa6dabac","./assets/e-nard.webp?v=c68547491dd5","./assets/e-nebo.webp?v=bc56c8c40d80","./assets/e-necho.webp?v=56ba196d7547","./assets/e-nicaea.webp?v=e16c33c5ff68","./assets/e-nicodemus.webp?v=f2bb8b790b33","./assets/e-nineveh.webp?v=45cb38a185c7","./assets/e-olives.webp?v=697537ffa590","./assets/e-omri.webp?v=8a78c2fde946","./assets/e-paradise.webp?v=2e26194f79c6","./assets/e-paul.webp?v=c3da9f903180","./assets/e-peace.webp?v=e1f5a612b3c0","./assets/e-pentecost.webp?v=c5a6454f5b58","./assets/e-philippi.webp?v=5fc1e56891b4","./assets/e-prayer.webp?v=a6d71eae49fc","./assets/e-presentation.webp?v=211c756e3667","./assets/e-prison.webp?v=1ac389a8b131","./assets/e-promise.webp?v=5bbbcd79b766","./assets/e-prophet.webp?v=2c4506491e4c","./assets/e-qumran.webp?v=c653cb6fce74","./assets/e-rahab-spies.webp?v=51391b4f7b66","./assets/e-rainbow.webp?v=f74db1de10f8","./assets/e-rest.webp?v=7b8e3891f73c","./assets/e-resurrection.webp?v=5929dafd434a","./assets/e-return.webp?v=35f3bc6d4607","./assets/e-revelation.webp?v=87c1ac9f52c7","./assets/e-romans.webp?v=b1373e77c8e8","./assets/e-rome-house.webp?v=0f85d2cab452","./assets/e-rome30.webp?v=758d5e2804b3","./assets/e-ruler.webp?v=37e24fa0ccee","./assets/e-ruth-book.webp?v=4e2ebf6b2d89","./assets/e-samaria.webp?v=c7585ff5f639","./assets/e-samaritan.webp?v=f1c9f84c0ec8","./assets/e-samuel-book.webp?v=f533e56a5ab2","./assets/e-satan-end.webp?v=907570b75bbd","./assets/e-saul.webp?v=2dcffe7cc5e7","./assets/e-septuagint.webp?v=82669512f7e1","./assets/e-sermon.webp?v=618381d15ed1","./assets/e-seven-men.webp?v=89af4cba720a","./assets/e-seven.webp?v=2d877b5d6b54","./assets/e-shallum.webp?v=1b53ed48c546","./assets/e-shiloh.webp?v=3c156d6208b0","./assets/e-shishak.webp?v=a6b6a45cda83","./assets/e-sinai.webp?v=e2055c23a5a9","./assets/e-sinaiticus.webp?v=1e5ba6e85418","./assets/e-sodom.webp?v=b54b9b99b396","./assets/e-sold.webp?v=df7b36f5dbb0","./assets/e-solomon.webp?v=82f6d6dc0ad3","./assets/e-son.webp?v=06ca9ccfa92d","./assets/e-split.webp?v=aa16b056eea2","./assets/e-stephen.webp?v=1d4de8a3b84f","./assets/e-storm.webp?v=f3a5f2e83ec7","./assets/e-supper.webp?v=36d9224d9a60","./assets/e-support.webp?v=29ce156af9cb","./assets/e-sychar.webp?v=913e5a6c6080","./assets/e-tabernacle.webp?v=2f93d0f04e19","./assets/e-temple-boy.webp?v=0f0d8e57aac8","./assets/e-temple-halt.webp?v=04d54ff15cf5","./assets/e-temple-restart.webp?v=1ba2ee916e47","./assets/e-temple.webp?v=abe3cc927637","./assets/e-temple2.webp?v=09edb153e3cf","./assets/e-test.webp?v=74fee750ded3","./assets/e-thessalonians.webp?v=e53af702b92c","./assets/e-timothy-two.webp?v=9625ed21f4a1","./assets/e-tomb.webp?v=765f8d03bf4d","./assets/e-transfiguration.webp?v=b5d6925fcb6f","./assets/e-tribulation.webp?v=d85a16d7bc75","./assets/e-twelve-spies.webp?v=336ba68ae28f","./assets/e-twelve.webp?v=b077c798fd42","./assets/e-twins.webp?v=614159bd7681","./assets/e-tyndale.webp?v=d884cd90bfe7","./assets/e-tyre.webp?v=e12b2b42cbb2","./assets/e-vulgate.webp?v=6723a6ba8d58","./assets/e-walls.webp?v=076cf31853ab","./assets/e-ww1.webp?v=da42ce7b6917","./assets/e-wycliffe.webp?v=69c4c05d0fcf","./assets/e-zech9.webp?v=683a60ecaf65","./assets/e-zeph.webp?v=b1186a61352b","./assets/e-zimri.webp?v=a0deca92eb3a","./assets/atlas.glb.gz?v=8c184994c6e7","./assets/ark.glb.gz?v=a08b80a0be40","./assets/tabernacle.glb.gz?v=e5bc00860182","./assets/camp.glb.gz?v=8d8560c02e82","./assets/statue.glb.gz?v=238b0e1174c0","./assets/temple.glb.gz?v=055027c9230f","./assets/zion.glb.gz?v=c8f122f72710","./assets/jerusalem.glb.gz?v=5b839cbfaecf","./assets/museum.js?v=30e7d5879621","./assets/curiosidades.json?v=5778472f9525"].map(path => new URL(path, ROOT).href));
const FILES = [
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  // pictures saved with "Guardar no projeto" (filled in by the build)
  
];

self.addEventListener('install', event => {
  const shell = FILES.map(path => new Request(new URL(path, ROOT), { cache: 'reload' }));
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(shell)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key === CACHE || key === MEDIA || key === FONTS) continue;
      // Only remove a pre-scope legacy cache if it contains this installation.
      if (key.startsWith(ROOT + 'geracoes-') || (/^geracoes-[a-f0-9]{12}$/.test(key) &&
          await caches.match(ROOT + 'index.html', { cacheName: key }))) await caches.delete(key);
    }
    if (ASSETS.size) {
      const media = await caches.open(MEDIA);
      await Promise.all((await media.keys()).filter(req => !ASSETS.has(req.url)).map(req => media.delete(req)));
    }
    await self.clients.claim();
  })());
});

// Exact matches include ?v=. A stale tab must never save a newly deployed file under an older hash.
async function mediaResponse(req, url) {
  const cache = await caches.open(MEDIA).catch(() => null);
  const hit = await cache?.match(req).catch(() => null);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.status !== 200 || res.redirected) return res;
  const bytes = await res.clone().arrayBuffer();
  // Some hosts transparently decompress .glb.gz files. In that case the compressed
  // digest is unavailable, so only accept the exact URL from this build.
  const decoded = url.pathname.endsWith('.glb.gz') && bytes.byteLength >= 4 &&
    new DataView(bytes).getUint32(0) === 0x676c5446;
  if (decoded) {
    if (!ASSETS.has(req.url)) return Response.error();
  } else {
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    const hash = Array.from(digest.subarray(0, 6), n => n.toString(16).padStart(2, '0')).join('');
    if (hash !== url.searchParams.get('v')) return Response.error();
  }
  // The download dialog checks for a completed write. Full storage must not break online use.
  if (cache) await cache.put(req, res.clone()).catch(() => {});
  return res;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Online navigation sees new releases. The offline fallback belongs to the installed worker.
  const page = url.origin + url.pathname;
  if (req.mode === 'navigate' && (page === ROOT || page === ROOT + 'index.html')) {
    event.respondWith((async () => {
      const live = await fetch(req).catch(() => null);
      if (live?.ok) return live;
      return await caches.match(ROOT + 'index.html', { cacheName: CACHE }) || live || Response.error();
    })());
    return;
  }

  if (page.startsWith(ROOT + 'assets/') && /^\?v=[a-f0-9]{12}$/.test(url.search)) {
    event.respondWith(mediaResponse(req, url));
    return;
  }
  if (page.startsWith(ROOT + 'icons/') || page.startsWith(ROOT + 'imagens/') || page === ROOT + 'manifest.webmanifest') {
    event.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req)));
    return;
  }

  // External typefaces are optional. The app has local fallbacks.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(caches.open(FONTS).then(async cache => {
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') await cache.put(req, res.clone()).catch(() => {});
      return res;
    }));
  }
});
