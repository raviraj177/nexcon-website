// NexCon "student's room at night": the 3D scene for the home page's first screen.
// The room itself is path traced ahead of time (see plate.js); only the things that move are drawn live, so it stays smooth.
// Plain three.js, mounted by components/StudentRoom.jsx with one call to mountRoom().
import * as THREE from 'three';
import { clamp, ease, easeIO, makeEssay, makeLaptop, makeHat } from './things.js';
import { makeHologram, CAMPUSES } from './campuses.js';
import { makeBooks, BOOKS } from './books.js';
import { MAT_TOP, PLACE, STAND_TOP, CAMPUS_SCALE, plateCamera } from './layout.js';
import {
  makePlate,
  makeCampusPicture,
  makeSign,
  loadPicture,
  contact,
  roomLight,
  decode,
  hush,
  tail,
} from './plate.js';
import { makeCloth } from './cloth.js';

const FILES = '/images/room/';
const LAMP = 0.7; // how strong the desk lamp is
// the lamp while the hologram takes its power: seconds, brightness. Off and on three times, never faster than that
const FLICK = [
  [0, 1],
  [0.05, 0.012],
  [0.27, 0.02],
  [0.29, 0.95],
  [0.42, 0.7],
  [0.45, 0.01],
  [0.72, 0.02],
  [0.74, 1.05],
  [0.86, 0.8],
  [0.89, 0.02],
  [1.12, 0.04],
  [1.15, 0.88],
  [1.5, 1],
];
const flicker = (t) => {
  const i = Math.max(
      1,
      FLICK.findIndex(([at]) => at >= t),
    ),
    [t0, a] = FLICK[i - 1],
    [t1, b] = FLICK[i];
  return a + (b - a) * clamp((t - t0) / (t1 - t0));
};
const tallFor = (host) => host.clientWidth < host.clientHeight && host.clientWidth <= 900;

/** Fetches the first pictures ahead of time, so the room is there the moment the logo opening ends. */
export function preload(host) {
  const kind = tallFor(host) ? 'tall' : 'wide';
  for (const f of [`${kind}-lamp`, `${kind}-rest`, `${kind}-cloth`, `${kind}-0`, 'logo-0', 'env'])
    new Image().src = `${FILES}${f}.webp`;
}

const V = (...a) => new THREE.Vector3(...a);

export async function mountRoom(
  host,
  { canvas, hotspots, calm = false, intro = true, onSay = () => {}, onBook = () => {}, onReady = () => {} },
) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const isTall = () => tallFor(host),
    settled = calm || !intro; // settled: everything is already in place, nothing plays first
  let ratio = Math.min(devicePixelRatio, 2, Math.sqrt(3.4e6 / Math.max(1, host.clientWidth * host.clientHeight))),
    tall = isTall(),
    kind = tall ? 'tall' : 'wide';
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#04080f');
  const camera = new THREE.PerspectiveCamera(27, 1, 6, 80),
    views = { wide: plateCamera('wide'), tall: plateCamera('tall') };

  /* pictures: the room for this screen shape, and each campus as it is needed */
  const store = new Map(),
    get = (url, l) => {
      if (!store.has(url)) {
        const p = loadPicture(url, l).then((t) => {
          renderer.initTexture(t);
          return t;
        });
        p.catch(() => store.delete(url));
        store.set(url, p);
      }
      return store.get(url);
    };
  const picture = (k, i) => get(`${FILES}${k}-${i}.webp`),
    logo = (i) => get(`${FILES}logo-${i}.webp`, false),
    room = (k) =>
      Promise.all([
        ...['lamp', 'rest'].map((f) => get(`${FILES}${k}-${f}.webp`)),
        get(`${FILES}${k}-cloth.webp`).catch(() => null),
      ]);

  // the lamp, for the things that move and the shadows they cast; everything still already holds its light
  const spot = new THREE.SpotLight('#ffd29a', 0, 26, 1.16, 0.25, 2);
  spot.position.set(1.92, 3.5, -1.66);
  spot.target.position.set(1.92, 0, -1.66 + 0.01);
  spot.castShadow = true;
  spot.shadow.mapSize.setScalar(1024);
  spot.shadow.camera.near = 0.6;
  spot.shadow.camera.far = 16;
  spot.shadow.normalBias = 0.02;
  spot.shadow.radius = 5;
  scene.add(spot, spot.target);
  const holoLight = new THREE.PointLight('#3b8dff', 0, 9, 2);
  holoLight.position.set(PLACE.campus[0], 1.8, PLACE.campus[1] + 0.8);
  scene.add(holoLight);

  const [first, firstLogo, [lampPic, restPic, clothPic], env, stack] = await Promise.all([
    picture(kind, 0),
    logo(0).catch(() => null),
    room(kind),
    roomLight(renderer, `${FILES}env.webp`),
    makeBooks(),
  ]);
  scene.environment = env;
  const plate = makePlate(spot),
    P = plate.uniforms,
    model = makeCampusPicture(),
    M = model.uniforms,
    sign = makeSign(),
    L = sign.uniforms;
  const cloth = makeCloth(P, { decode, hush, tail, calm });
  scene.add(plate.mesh, cloth.mesh, model.mesh, sign.mesh);
  const essay = makeEssay(),
    laptop = makeLaptop(),
    hat = makeHat(),
    holo = makeHologram(),
    U = holo.uniforms;
  const put = (g, [x, z, r], y = MAT_TOP) => {
    g.position.set(x, y, z);
    g.rotation.y = r;
    scene.add(g);
  };
  put(essay.group, PLACE.essay);
  put(laptop.group, PLACE.laptop);
  put(stack.group, PLACE.stack);
  const hatY = stack.top;
  stack.group.add(hat.group);
  hat.group.scale.setScalar(0.84);
  const HAT = { x: 0.05, y: hatY, z: -0.3, rx: -0.05, ry: 0.35, rz: 0.02 },
    poseHat = (a) => {
      hat.group.position.set(a.x, a.y, a.z);
      hat.group.rotation.set(a.rx, a.ry, a.rz);
    };
  poseHat(HAT);
  const under = contact(1.2, 1.2, 0, hatY + 0.008, 0, 0.35, 0.6, 0.22);
  under.renderOrder = 5;
  stack.group.add(under);
  const projector = new THREE.Group();
  put(projector, PLACE.campus, STAND_TOP);
  holo.group.scale.setScalar(CAMPUS_SCALE);
  projector.add(holo.group);
  // an unseen copy of the campus stops the lamp's light, so its shadow falls on the wall and the stand
  const caster = new THREE.Mesh(
    new THREE.BufferGeometry(),
    new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
  );
  caster.scale.setScalar(CAMPUS_SCALE);
  caster.castShadow = true;
  projector.add(caster);
  const setCaster = (i) => {
    caster.geometry = holo.shape(i);
  };
  scene.add(
    contact(2.12, 1.4, PLACE.stack[0], MAT_TOP + 0.004, PLACE.stack[1], PLACE.stack[2], 0.72, 0.16),
    contact(3.3, 3.3, PLACE.campus[0], STAND_TOP + 0.003, PLACE.campus[1], 0, 0.5, 0.12),
  );
  // live things are drawn over the room, after the campus picture
  for (const g of [laptop.group, stack.group])
    g.traverse((o) => {
      if (o.isMesh) {
        o.renderOrder = 4;
      }
    });
  essay.group.traverse((o) => {
    if (o.isMesh && !o.renderOrder) o.renderOrder = 4;
  });
  holo.group.renderOrder = 3;

  // dust in the lamp light, steam over the tea
  const N = 60,
    dp = new Float32Array(N * 3),
    D = [...Array(N)].map((_, i) => [
      Math.sin(i * 12.9) * 2.4 + 1.3,
      (i * 0.618) % 1,
      Math.cos(i * 7.7) * 1.5 - 0.6,
      i,
    ]),
    dust = new THREE.Points(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dp, 3)),
      new THREE.PointsMaterial({
        color: '#ffd9a4',
        size: 0.045,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
  dust.renderOrder = 6;
  dust.frustumCulled = false;
  scene.add(dust);
  const steamU = { time: { value: 0 }, k: { value: 1 } },
    steam = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 1.7),
      new THREE.ShaderMaterial({
        uniforms: steamU,
        transparent: true,
        depthWrite: false,
        vertexShader:
          'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `
    varying vec2 vUv; uniform float time, k; float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
    void main(){ float y = vUv.y, x = (vUv.x - .5) * 2. + (n(vec2(y * 2.2 - time * .35, time * .1)) - .5) * 1.1 * y; float w = .16 + y * .4, a = exp(-x * x / (w * w)) * smoothstep(0., .12, y) * smoothstep(1., .3, y); a *= .25 + .75 * smoothstep(.35, .75, n(vec2(x * 3.2, y * 3. - time * .55)) * .6 + n(vec2(x * 7., y * 6. - time * .9)) * .4); gl_FragColor = vec4(vec3(1., .9, .76), a * .16 * k); }`,
      }),
    );
  steam.position.set(5.65, 1.62, 1.0);
  steam.renderOrder = 6;
  scene.add(steam);
  const idle = () => {
    P.time.value = L.time.value = U.time.value = M.time.value = steamU.time.value = clock;
    for (const [x, y, z, i] of D) {
      dp[i * 3] = x + Math.sin(clock * 0.12 + i) * 0.35;
      dp[i * 3 + 1] = 0.4 + ((y * 3.2 + clock * 0.05) % 3.2);
      dp[i * 3 + 2] = z + Math.cos(clock * 0.1 + i * 2) * 0.3;
    }
    dust.geometry.attributes.position.needsUpdate = true;
  };

  /* what can be pressed */
  const hits = [],
    hit = (name, parent, w, h, d, x, y, z, dot) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d));
      m.visible = false;
      m.position.set(x, y, z);
      m.userData = { name };
      const a = new THREE.Object3D();
      a.position.set(...dot);
      parent.add(m, a);
      hits.push(m);
      return a;
    };
  const anchors = {
    essay: hit('essay', essay.group, 2.1, 0.3, 2.9, 0, 0.1, 0, [0.62, 0.06, 1.12]),
    laptop: hit('laptop', laptop.group, 3.1, 1.9, 2.2, 0, 0.95, -0.1, [-1.15, 0.12, 0.74]),
    hat: hit('hat', hat.group, 1.9, 0.55, 1.9, 0, 0.3, 0, [-0.35, 0.56, 0.42]),
    books: hit('books', stack.group, 0.01, 0.01, 0.01, 0, -1, 0, [0.72, hatY * 0.42, 0.76]),
    campus: hit('campus', projector, 3.4, 1.7, 3.2, 0, 0.75, 0, [0, -0.06, 1.86]),
  };
  stack.books.forEach((b) => {
    const s = BOOKS[b.userData.n],
      m = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, s.d));
    m.visible = false;
    m.position.y = s.h / 2;
    m.userData = { name: 'books', book: b.userData.n };
    b.add(m);
    hits.push(m);
  });

  /* animation */
  const tweens = new Map(),
    tween = (key, dur, fn, { delay = 0, done } = {}) => {
      if (calm) {
        fn(1);
        done?.();
        wake(true);
        return;
      }
      tweens.set(key, { t: -delay, dur, fn, done });
      wake(true);
    };
  const view = {
    az: 0,
    el: 0,
    taz: 0,
    tel: 0,
    drag: 0,
    scroll: 0,
    tscroll: 0,
    intro: settled ? 0 : 1,
    words: settled ? 1 : 0,
  };
  let raf = 0,
    prev = 0,
    seen = true,
    shadows = true,
    paused = calm,
    clock = 0,
    writeT = 0,
    writing = false,
    hover = null,
    lampK = settled ? 1 : 0,
    blue = 0,
    busy = false,
    tick = 0,
    slow = 0,
    frames = 0,
    dirty = true;
  const WRITE = 15,
    REST = [1.32, 0.35];
  const query = new URLSearchParams(location.search),
    manual = query.has('step'),
    keep = manual || query.has('full'); // tests move time by hand with advance()
  function wake(sh) {
    if (sh) shadows = true;
    dirty = true;
    if (!manual && !raf && seen && !document.hidden) {
      prev = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
  const power = () => {
    P.lampK.value = lampK * LAMP;
    M.lampK.value = L.lampK.value = lampK;
    P.blueK.value = blue;
    spot.intensity = 190 * LAMP * lampK;
    scene.environmentIntensity = 0.5 + 1.5 * lampK;
    holoLight.intensity = 9 * blue;
    holo.group.visible = U.power.value > 0.01;
    under.position.x = hat.group.position.x;
    under.position.z = hat.group.position.z;
    under.material.uniforms.k.value =
      0.6 *
      clamp(1 - Math.abs(hat.group.position.y - hatY) * 3) *
      clamp(1 - Math.hypot(hat.group.position.x - HAT.x, hat.group.position.z - HAT.z) * 2) *
      (1 - (stack.books.at(-1).userData.k || 0));
    dust.material.opacity = 0.3 * lampK;
    steamU.k.value = 0.4 + 0.6 * lampK;
  };
  let top = 2;
  const place = (i, t, l) => {
    const g = holo.shape(i);
    // clear of the rooftops as the camera sees them: buildings at the back stand higher in the picture
    const p = g.attributes.position,
      lean = Math.tan(views[kind].el);
    let up = 0;
    for (let n = 0; n < p.count; n++) if (Math.abs(p.getX(n)) < 0.85) up = Math.max(up, p.getY(n) - p.getZ(n) * lean);
    top = up * CAMPUS_SCALE + STAND_TOP - 0.06;
    sign.set(l, tall ? 1.35 : 1);
    if (holo.index !== i || !caster.geometry.attributes.position) {
      holo.show(i);
      setCaster(i);
    }
    M.map.value = t;
    model.mesh.visible = !!t;
  };
  // the pen: lifted off the desk, writes the page, then lies down again
  function stepEssay(dt) {
    writeT += dt;
    const lift = 1.1;
    if (writeT < lift) {
      const k = easeIO(writeT / lift),
        [x, z] = essay.write(0);
      essay.hold(k);
      essay.place(REST[0] + (x - REST[0]) * k, REST[1] + (z - REST[1]) * k, Math.sin(k * Math.PI) * 0.75);
      shadows = true;
    } else if (writeT < lift + WRITE) {
      const [x, z] = essay.write((writeT - lift) / WRITE);
      essay.hold(1);
      essay.place(x, z, Math.max(0, Math.sin(clock * 5.3)) * 0.012, Math.sin(clock * 21) * 0.022);
      if (tick % 3 === 0) shadows = true;
    } else {
      const k = easeIO(clamp((writeT - lift - WRITE - 0.3) / 1.2)),
        [x, z] = essay.write(1);
      essay.hold(1 - k);
      essay.place(x + (REST[0] - x) * k, z + (REST[1] - z) * k, Math.sin(k * Math.PI) * 0.6);
      shadows = true;
      if (k >= 1) writing = false;
    }
  }
  function update(dt) {
    clock += dt;
    tick++;
    let move = false;
    for (const [k, w] of [...tweens]) {
      w.t += dt;
      if (w.t >= 0) {
        w.fn(clamp(w.t / w.dur));
        shadows = true;
      }
      if (w.t >= w.dur) {
        if (tweens.get(k) === w) tweens.delete(k);
        w.done?.();
      }
      move = true;
    }
    if (writing && !paused) {
      stepEssay(dt);
      move = shadows = true;
    }
    const f = 1 - Math.exp(-dt * 5);
    view.az += (view.taz + view.drag - view.az) * f;
    view.el += (view.tel - view.el) * f;
    view.scroll += (view.tscroll - view.scroll) * f;
    return (
      move ||
      Math.abs(view.taz + view.drag - view.az) + Math.abs(view.tel - view.el) + Math.abs(view.tscroll - view.scroll) >
        0.0002
    );
  }
  function frame(now) {
    raf = 0;
    const gap = now - prev;
    prev = now;
    const move = update(Math.min(0.05, gap / 1000));
    if (move || dirty || !paused) {
      if (!paused) idle();
      power();
      draw();
      // a slow machine gets a slightly softer picture instead of a stuttering one
      if (!keep && ++frames > 20) {
        slow = slow * 0.92 + (gap > 24 && gap < 300 ? 0.08 : 0);
        if (slow > 0.6 && ratio > 0.8) {
          slow = 0;
          frames = 0;
          ratio = Math.max(0.8, ratio * 0.78);
          size();
        }
      }
    }
    dirty = false;
    if ((move || !paused) && seen && !document.hidden) raf = requestAnimationFrame(frame);
  }
  const v = V(),
    look = V();
  function draw() {
    const c = views[kind],
      s = view.scroll,
      az = c.az + view.az,
      el = c.el + view.el + s * 0.012;
    look.set(...c.look);
    camera.position
      .set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
      .multiplyScalar(c.dist)
      .add(look);
    camera.lookAt(look);
    camera.updateMatrixWorld();
    steam.quaternion.copy(camera.quaternion);
    sign.mesh.quaternion.copy(camera.quaternion);
    sign.mesh.position.set(
      PLACE.campus[0],
      top + 0.2 + (sign.mesh.userData.h || 0) / 2 + Math.sin(clock * 0.9) * 0.018,
      PLACE.campus[1],
    );
    lens(1 - view.intro * 0.05 - s * 0.05);
    P.dim.value = M.dim.value = L.dim.value = s;
    P.words.value.set(view.words, tall ? 1 : 0, renderer.domElement.width, renderer.domElement.height);
    P.hasShadow.value = spot.shadow.map ? 1 : 0;
    P.shadowMap.value = spot.shadow.map?.depthTexture || null;
    renderer.shadowMap.needsUpdate = shadows;
    shadows = false;
    renderer.render(scene, camera);
    if (!P.shadowMap.value && spot.shadow.map) {
      P.shadowMap.value = spot.shadow.map.depthTexture;
      P.hasShadow.value = 1;
      renderer.render(scene, camera);
    }
    const w = host.clientWidth,
      h = host.clientHeight;
    for (const [name, a] of Object.entries(anchors)) {
      a.getWorldPosition(v).project(camera);
      hotspots[name].style.transform =
        `translate(${(((v.x + 1) / 2) * w).toFixed(1)}px, ${(((1 - v.y) / 2) * h).toFixed(1)}px)`;
    }
  }
  // the camera never leaves the spot the pictures were made from; other screen shapes only see more or less of them
  let aspect = 1;
  function lens(zoom) {
    const { plate: p, dist } = views[kind],
      fit = tall
        ? Math.min(5 / (dist * aspect), 0.42, (p.x1 - p.x0) / 2 / aspect)
        : Math.min(Math.max(10.2 / (dist * aspect), 5.3 / dist), 0.285, 0.52 / aspect);
    const t = fit * zoom,
      cx = tall ? 0 : -0.37 * fit * aspect,
      cy = clamp(tall ? 0.064 * fit : 0, p.y0 + fit, p.y1 - fit),
      n = camera.near;
    camera.projectionMatrix.makePerspective(
      (cx - t * aspect) * n,
      (cx + t * aspect) * n,
      (cy + t) * n,
      (cy - t) * n,
      n,
      camera.far,
    );
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }
  const use = (a, b, folds, pic) => {
    plate.view(views[kind], a, b);
    cloth.view(kind, folds);
    model.view(views[kind]);
    M.map.value = pic;
    dirty = true;
  };
  function size() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    aspect = w / h;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    const t = isTall();
    if (t !== tall) {
      const k = t ? 'tall' : 'wide';
      Promise.all([room(k), picture(k, holo.index)])
        .then(([[a, b, folds], pic]) => {
          if (isTall() !== t) return;
          tall = t;
          kind = k;
          use(a, b, folds, pic);
          sign.set(L.map.value, tall ? 1.35 : 1);
          wake(true);
        })
        .catch(() => {});
    }
    power();
    draw();
    wake();
  }

  /* what each object does */
  let open = null,
    tosses = 0;
  // the book slides out, lifts towards you and turns its cover to face you
  const bookPose = (b, k) => {
    const u = b.userData,
      out = easeIO(clamp(k / 0.5)),
      lift = easeIO(clamp((k - 0.35) / 0.65));
    b.position.set(
      u.x + ((tall ? -0.75 : -0.45) - u.x) * lift,
      u.y + (hatY + 1.0 - u.y) * lift,
      u.z + 1.75 * out + 0.7 * lift,
    );
    b.rotation.set(1.02 * lift, u.r + (-Math.PI / 2 + 0.1 - u.r) * lift, 0, 'XYZ');
    b.scale.setScalar(1 + 0.4 * lift);
    u.cover.emissiveIntensity = 0.75 * lift;
  };
  const moveBook = (n, to) => {
    const b = stack.books.find((o) => o.userData.n === n),
      from = b.userData.k || 0;
    tween(`book${n}`, to ? 1.15 : 0.95, (p) => {
      b.userData.k = from + (to - from) * p;
      bookPose(b, b.userData.k);
    });
  };
  const showBook = (n) => {
    if (open === n) return;
    if (open !== null) moveBook(open, 0);
    open = n;
    if (n !== null) {
      moveBook(n, 1);
      onSay(`${BOOKS[n].title}${BOOKS[n].author ? `, ${BOOKS[n].author}` : ''}`);
    }
    onBook(n === null ? null : BOOKS[n], n);
  };
  const act = {
    essay() {
      writeT = writing ? 1.1 : 0;
      writing = true;
      if (calm) {
        essay.write(1);
        wake();
      } else {
        if (paused) host.dispatchEvent(new CustomEvent('room:resume'));
        wake();
      }
      onSay('Writing the essay');
    },
    laptop() {
      if (tweens.has('send') || tweens.has('lid')) return;
      if (laptop.sent) {
        laptop.sent = false;
        laptop.draw(0);
        wake();
        onSay('Application ready to send');
        return;
      }
      onSay('Sending the application');
      tween('send', 1.5, (p) => laptop.draw(Math.min(0.999, 0.02 + easeIO(p))), {
        done() {
          laptop.sent = true;
          laptop.draw(1);
          wake();
          onSay('Application sent');
        },
      });
    },
    // lands on the books, slides off to the side, or falls off the desk; a fallen hat goes back on the pile
    hat(kind) {
      if (tweens.has('hat')) return;
      const r = Math.random();
      kind =
        typeof kind === 'string'
          ? kind
          : ++tosses === 1
            ? r < 0.5
              ? 'side'
              : 'land'
            : r < 0.4
              ? 'land'
              : r < 0.72
                ? 'side'
                : 'off';
      const end =
        kind === 'land'
          ? HAT
          : kind === 'side'
            ? { x: tall ? 0.1 : 1.75, y: 0.01, z: tall ? 1.95 : 0.75 + Math.random() * 0.3, rx: 0, ry: 1.2, rz: 0 }
            : { x: 0.9, y: -8, z: 4.2, rx: 1.4, ry: 1, rz: 0.8 };
      const flips = kind === 'off' ? 1 : -1,
        up = kind === 'land' ? 1.7 : 1.9;
      onSay(
        {
          land: 'The hat landed back on the books',
          side: 'The hat slid off to the side',
          off: 'The hat fell off the desk',
        }[kind],
      );
      if (calm) return;
      tween(
        'hat',
        kind === 'off' ? 1.6 : 1.45,
        (p) => {
          const e = kind === 'off' ? p : clamp(p / 0.86),
            hop = kind === 'side' && p > 0.86 ? Math.sin(((p - 0.86) / 0.14) * Math.PI) * 0.12 : 0;
          poseHat({
            x: HAT.x + (end.x - HAT.x) * e,
            z: HAT.z + (end.z - HAT.z) * e,
            y: hatY + (end.y - hatY) * (kind === 'off' ? e ** 2 : e) + 4 * up * e * (1 - e) + hop,
            rx: HAT.rx + flips * easeIO(e) * Math.PI * 2 + (end.rx - HAT.rx) * e,
            ry: 0.35 + (end.ry - 0.35 + Math.PI * 2 * (kind === 'land')) * easeIO(e),
            rz: 0.02 + Math.sin(e * Math.PI) * (kind === 'side' ? -0.5 : 0) + end.rz * e + hop * 0.8,
          });
          hat.tassel.rotation.set(
            Math.sin(p * 9) * (1 - p) * 0.9,
            0,
            Math.cos(p * 7) * (1 - p) * 0.5 * Math.min(1, p * 8),
          );
        },
        {
          done() {
            if (kind === 'land') {
              poseHat(HAT);
              tween('tassel', 0.9, (p) => hat.tassel.rotation.set(Math.sin(p * 12) * (1 - p) * 0.25, 0, 0));
              return;
            }
            const from = { x: end.x, y: end.y, z: end.z };
            tween(
              'hat',
              1.0,
              (p) => {
                const k = easeIO(p);
                poseHat(
                  kind === 'off'
                    ? { ...HAT, y: hatY + 4.5 * (1 - ease(p)), ry: 0.35 - (1 - ease(p)) * 2 }
                    : {
                        ...HAT,
                        x: from.x + (HAT.x - from.x) * k,
                        z: from.z + (HAT.z - from.z) * k,
                        y: from.y + (hatY - from.y) * k + Math.sin(k * Math.PI) * 0.9,
                        ry: 1.2 + (0.35 - 1.2) * k,
                      },
                );
              },
              {
                delay: kind === 'off' ? 0.35 : 1.1,
                done() {
                  poseHat(HAT);
                },
              },
            );
          },
        },
      );
    },
    books(n) {
      if (typeof n === 'number') return showBook(open === n ? null : n);
      const list = stack.books.map((b) => b.userData.n).reverse();
      showBook(open === null ? list[0] : list[(list.indexOf(open) + 1) % list.length]);
    },
    // the change draws the power: the lamp dips, the model breaks up into a blue hologram for a moment, and the next one is there
    campus() {
      if (busy) return;
      busy = true;
      const next = (holo.index + 1) % CAMPUSES.length,
        ready = Promise.all([picture(kind, next), logo(next).catch(() => null)]);
      onSay(CAMPUSES[next][0]);
      const settle = async () => {
        try {
          place(next, ...(await ready));
        } catch {
          place(next, null, null);
        }
        const after = (next + 1) % CAMPUSES.length;
        picture(kind, after).catch(() => {});
        logo(after).catch(() => {});
      };
      if (calm) {
        settle().then(() => {
          busy = false;
          wake(true);
        });
        return;
      }
      // busy until the lamp is steady and the new campus stands
      let left = 2;
      const calmAgain = () => {
        if (--left) return;
        busy = false;
        wake(true);
      };
      tween(
        'flick',
        FLICK.at(-1)[0],
        (p) => {
          lampK = flicker(p * FLICK.at(-1)[0]);
        },
        {
          done() {
            lampK = 1;
            calmAgain();
          },
        },
      );
      tween(
        'out',
        0.2,
        (p) => {
          M.tear.value = L.tear.value = L.blue.value = p;
          M.light.value = 1 - p * 0.4;
          blue = p;
          U.power.value = p;
          U.glitch.value = 1;
        },
        {
          done() {
            M.show.value = L.show.value = 0;
            holo.show(next);
            setCaster(next);
            let named = false;
            const wait = settle().then(() => {
              named = true;
            });
            let t = 0;
            tween(
              'blue',
              0.24,
              (p) => {
                t = p;
                if (named) {
                  L.show.value = clamp(p * 4);
                  L.blue.value = 1;
                  L.tear.value = 0.7 * (1 - p);
                }
                U.glitch.value = 0.8 * (1 - p);
              },
              {
                done() {
                  wait.then(() => {
                    L.blue.value = 1;
                    L.tear.value = 0;
                    M.tear.value = 0;
                    M.light.value = 1;
                    tween(
                      'in',
                      0.5,
                      (p) => {
                        const e = ease(p);
                        M.show.value = e;
                        L.show.value = Math.max(L.show.value, clamp(p * 3));
                        L.blue.value = 1 - easeIO(p);
                        U.power.value = 1 - e;
                        blue = 1 - e;
                      },
                      {
                        done() {
                          blue = U.power.value = L.blue.value = L.tear.value = 0;
                          M.show.value = L.show.value = 1;
                          calmAgain();
                        },
                      },
                    );
                  });
                },
              },
            );
          },
        },
      );
    },
  };

  /* pointer and keyboard */
  const ray = new THREE.Raycaster(),
    at = new THREE.Vector2();
  const find = (e) => {
    const r = canvas.getBoundingClientRect();
    at.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    ray.setFromCamera(at, camera);
    return ray.intersectObjects(hits, false)[0]?.object.userData || null;
  };
  const setHover = (n) => {
    if (n === hover) return;
    if (hover) hotspots[hover].classList.remove('is-over');
    hover = n;
    if (n) hotspots[n].classList.add('is-over');
    canvas.style.cursor = n ? 'pointer' : '';
  };
  const off = [],
    on = (el, type, fn, o) => {
      el.addEventListener(type, fn, o);
      off.push(() => el.removeEventListener(type, fn, o));
    };
  let down = null;
  const LIMIT = 0.04,
    turn = (d) => {
      view.drag = clamp(view.drag + d, -LIMIT, LIMIT);
      wake();
    };
  on(canvas, 'pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY, d: view.drag, on: find(e), moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  on(canvas, 'pointermove', (e) => {
    if (down) {
      if (Math.abs(e.clientX - down.x) > 6) down.moved = true;
      if (down.moved) {
        view.drag = clamp(down.d - (e.clientX - down.x) * 0.0003, -LIMIT, LIMIT);
        wake();
      }
    } else if (e.pointerType === 'mouse') setHover(find(e)?.name || null);
  });
  on(canvas, 'pointerup', () => {
    if (down && !down.moved) {
      if (down.on) act[down.on.name](down.on.book);
      else if (open !== null) showBook(null);
    }
    down = null;
  });
  on(canvas, 'pointercancel', () => {
    down = null;
  });
  on(canvas, 'pointerleave', () => {
    if (!down) setHover(null);
  });
  if (!calm && matchMedia('(hover: hover)').matches)
    on(window, 'pointermove', (e) => {
      if (e.pointerType !== 'mouse' || down) return;
      view.taz = (e.clientX / innerWidth - 0.5) * -0.026;
      view.tel = (e.clientY / innerHeight - 0.5) * 0.012;
      if (seen) wake();
    });
  if (!calm)
    on(
      window,
      'scroll',
      () => {
        view.tscroll = clamp(scrollY / Math.max(1, host.clientHeight));
        if (seen) wake();
      },
      { passive: true },
    );
  for (const [name, b] of Object.entries(hotspots)) {
    on(b, 'click', () => act[name]());
    on(b, 'keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        turn(e.key === 'ArrowLeft' ? 0.015 : -0.015);
        e.preventDefault();
      }
    });
  }
  const ro = new ResizeObserver(size);
  ro.observe(host);
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen) wake();
  });
  io.observe(host);
  on(document, 'visibilitychange', () => wake());

  /* the opening: lamp, laptop, pen, campus, then the words */
  use(lampPic, restPic, clothPic, first);
  place(0, first, firstLogo);
  essay.write(settled ? 1 : 0);
  essay.hold(0);
  essay.place(...REST);
  const lid = (p) => {
    laptop.open(p);
    P.screenK.value = p;
    laptop.screen.visible = p > 0.02;
  };
  lid(settled ? 1 : 0);
  M.show.value = L.show.value = settled ? 1 : 0;
  L.blue.value = settled ? 0 : 1;
  U.rise.value = 1;
  U.power.value = 0;
  idle();
  size();
  if (settled) onReady();
  else {
    prev = performance.now();
    busy = true;
    tween(
      'lamp',
      0.9,
      (p) => {
        lampK =
          p < 0.12 ? p * 4 : p < 0.3 ? 0.12 : p < 0.42 ? 0.7 : p < 0.5 ? 0.35 : 0.35 + ease((p - 0.5) / 0.5) * 0.65;
      },
      { delay: 0.45 },
    );
    tween('intro', 5, (p) => {
      view.intro = 1 - easeIO(p);
    });
    tween('lid', 1.9, (p) => lid(easeIO(p)), { delay: 1.1 });
    tween('pen', 0.1, () => {}, {
      delay: 2.6,
      done() {
        writing = true;
      },
    });
    tween(
      'rise',
      0.55,
      (p) => {
        U.rise.value = ease(p);
        U.power.value = Math.min(1, p * 3);
        blue = Math.min(1, p * 3);
        U.glitch.value = (1 - p) * 0.4;
      },
      {
        delay: 3.4,
        done() {
          U.glitch.value = 0;
          tween(
            'in',
            0.9,
            (p) => {
              const e = ease(p);
              M.show.value = e;
              L.show.value = clamp(p * 2);
              L.tear.value = 0.5 * (1 - clamp(p * 2));
              L.blue.value = 1 - easeIO(clamp(p * 1.5 - 0.5));
              U.power.value = blue = 1 - e;
            },
            {
              done() {
                M.show.value = 1;
                U.power.value = blue = L.blue.value = L.tear.value = 0;
                busy = false;
                picture(kind, 1).catch(() => {});
                logo(1).catch(() => {});
              },
            },
          );
        },
      },
    );
    tween('words', 0.1, () => {}, { delay: 5.0, done: onReady });
    tween(
      'shade',
      1.4,
      (p) => {
        view.words = easeIO(p);
      },
      { delay: 4.4 },
    );
  }
  const advance = (s) => {
    for (let t = 0; t < s; t += 0.02) update(0.02);
    shadows = true;
    idle();
    power();
    draw();
  };
  return {
    act,
    turn,
    advance,
    pause(p) {
      paused = p;
      wake();
    },
    book: showBook,
    info: () => ({ ...renderer.info.render, tick, ratio, kind, campus: CAMPUSES[holo.index][0], open, busy }),
    campuses: CAMPUSES.map((c) => c[0]),
    quiet() {
      if (!view.words) {
        tweens.delete('shade');
        view.words = 1;
        wake();
      }
    },
    destroy() {
      seen = false;
      cancelAnimationFrame(raf);
      off.forEach((f) => f());
      ro.disconnect();
      io.disconnect();
      for (const p of store.values())
        p.then(
          (t) => t.dispose(),
          () => {},
        );
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
