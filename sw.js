// Service worker: offline cache for the installed web app.
// build.mjs writes dist/sw.js from this file with the release version and file list filled in.
const CACHE = "valerchero-0.1.16";
const RT = 'valerchero-rt';
const FILES = ["./","index.html","app.webmanifest","game.js?v=0.1.16","assets/ground.jpg","assets/ground2.jpg","assets/ground3.jpg","assets/ground4.jpg","assets/ground5.jpg","assets/ground6.jpg","assets/hero.glb","assets/hero.png","assets/icon-180.png","assets/icon-192.png","assets/icon-512.png","assets/icons/alarm.png","assets/icons/ammo.png","assets/icons/anvil.png","assets/icons/armor.png","assets/icons/axe.png","assets/icons/bag.png","assets/icons/balalaika.png","assets/icons/ball.png","assets/icons/banish.png","assets/icons/belt.png","assets/icons/books.png","assets/icons/boomerang.png","assets/icons/bracer.png","assets/icons/brazier.png","assets/icons/bugle.png","assets/icons/candle.png","assets/icons/candy.png","assets/icons/castle.png","assets/icons/cat.png","assets/icons/chest.png","assets/icons/chicken.png","assets/icons/cleaver.png","assets/icons/clock.png","assets/icons/clock2.png","assets/icons/clover.png","assets/icons/coin.png","assets/icons/crackers.png","assets/icons/cross.png","assets/icons/crown.png","assets/icons/crown4.png","assets/icons/dice.png","assets/icons/doves.png","assets/icons/drone.png","assets/icons/dumbbell.png","assets/icons/eskimo.png","assets/icons/factory.png","assets/icons/fang.png","assets/icons/firestaff.png","assets/icons/garlic.png","assets/icons/gclover.png","assets/icons/gift.png","assets/icons/guitar.png","assets/icons/gun.png","assets/icons/heart.png","assets/icons/hedgehog.png","assets/icons/helmet.png","assets/icons/hourglass.png","assets/icons/ice.png","assets/icons/icicle.png","assets/icons/key.png","assets/icons/knife.png","assets/icons/knuckles.png","assets/icons/library.png","assets/icons/lid.png","assets/icons/lighter.png","assets/icons/lightning.png","assets/icons/lock.png","assets/icons/magnet.png","assets/icons/map.png","assets/icons/matryoshka.png","assets/icons/mine.png","assets/icons/minigun.png","assets/icons/mirror.png","assets/icons/pentagram.png","assets/icons/pickles.png","assets/icons/pie.png","assets/icons/roulette.png","assets/icons/rune.png","assets/icons/samovar.png","assets/icons/samovar_evo.png","assets/icons/scythe.png","assets/icons/shawarma.png","assets/icons/skull.png","assets/icons/sneakers.png","assets/icons/swamp.png","assets/icons/taiga.png","assets/icons/tesla.png","assets/icons/ticket.png","assets/icons/tire.png","assets/icons/tire_evo.png","assets/icons/tmap.png","assets/icons/token.png","assets/icons/tomb.png","assets/icons/tome.png","assets/icons/trophy.png","assets/icons/ushanka.png","assets/icons/vacuum.png","assets/icons/valenki.png","assets/icons/wallet.png","assets/icons/wand.png","assets/icons/water.png","assets/manifest.json","assets/mobs/barrel.glb","assets/mobs/bat.glb","assets/mobs/clockmaster.glb","assets/mobs/death.glb","assets/mobs/drone.glb","assets/mobs/flybook.glb","assets/mobs/forgegolem.glb","assets/mobs/gargoyle.glb","assets/mobs/ghost.glb","assets/mobs/golem.glb","assets/mobs/icequeen.glb","assets/mobs/icespirit.glb","assets/mobs/imp.glb","assets/mobs/mosquito.glb","assets/mobs/mudman.glb","assets/mobs/mummy.glb","assets/mobs/plant.glb","assets/mobs/rat.glb","assets/mobs/robot.glb","assets/mobs/skeleton.glb","assets/mobs/slime.glb","assets/mobs/snowman.glb","assets/mobs/swampking.glb","assets/mobs/werewolf.glb","assets/mobs/yeti.glb","assets/mobs/zombie.glb","assets/music/battle.mp3","assets/music/castle.mp3","assets/music/crypt.mp3","assets/music/death.mp3","assets/music/factory.mp3","assets/music/library.mp3","assets/music/taiga.mp3","assets/proj/axe.glb","assets/proj/book.glb","assets/proj/cat.glb","assets/proj/cracker.glb","assets/proj/cross.glb","assets/proj/flask.glb","assets/proj/knife.glb","assets/proj/pigeon.glb","assets/props/boulder.glb","assets/props/bush.glb","assets/props/crypt.glb","assets/props/deadtree.glb","assets/props/fir.glb","assets/props/hut.glb","assets/props/icerock.glb","assets/props/oak.glb","assets/props/pillar.glb","assets/props/snowfir.glb","assets/props/snowrock.glb","assets/props/tomb.glb","assets/sfx/boom.mp3","assets/sfx/boss.mp3","assets/sfx/chest.mp3","assets/sfx/coin.mp3","assets/sfx/death.mp3","assets/sfx/fanfare3.mp3","assets/sfx/fanfare5.mp3","assets/sfx/fire.mp3","assets/sfx/gem.mp3","assets/sfx/gun.mp3","assets/sfx/heal.mp3","assets/sfx/hit.mp3","assets/sfx/horn.mp3","assets/sfx/hurt.mp3","assets/sfx/kill.mp3","assets/sfx/levelup.mp3","assets/sfx/map.mp3","assets/sfx/pentagram.mp3","assets/sfx/select.mp3","assets/sfx/shoot.mp3","assets/sfx/splash.mp3","assets/sfx/steam.mp3","assets/sfx/strum.mp3","assets/sfx/tick.mp3","assets/sfx/token.mp3","assets/sfx/whip.mp3","assets/sfx/win.mp3","assets/sfx/zap.mp3","assets/skins/alex.glb","assets/skins/benny.glb","assets/skins/clock.glb","assets/skins/commando.glb","assets/skins/cosmonaut.glb","assets/skins/cowboy.glb","assets/skins/dirty.glb","assets/skins/forge.glb","assets/skins/gigachad.glb","assets/skins/hunter.glb","assets/skins/knight.glb","assets/skins/samurai.glb","assets/skins/sphinx.glb","assets/skins/toad.glb","assets/skins/viking.glb","assets/skins/zeus.glb","assets/sprites/bat.png","assets/sprites/death.png","assets/sprites/ghost.png","assets/sprites/golem.png","assets/sprites/skeleton.png","assets/sprites/slime.png"];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('valerchero-') && k !== CACHE && k !== RT).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === self.location.origin) {
    if (r.mode === 'navigate') {
      // page: network first, so a new release is seen on the next launch; cache when offline
      e.respondWith(fetch(r).catch(() => caches.match('./', { cacheName: CACHE, ignoreSearch: true })));
      return;
    }
    e.respondWith(caches.match(r, { cacheName: CACHE }).then((m) => m || fetch(r)));
    return;
  }
  if (FONTS.includes(u.hostname)) {
    // fonts: cached copy at once, refreshed in the background
    e.respondWith(caches.open(RT).then((c) => c.match(r).then((m) => {
      const net = fetch(r).then((res) => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => m);
      return m || net;
    })));
  }
});
