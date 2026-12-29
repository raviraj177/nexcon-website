// Helpers and the objects kept from the first desk preview: essay and pen, laptop, scholar hat.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const NAVY = '#0e1a30',
  IVORY = '#f5f1ea',
  ORANGE = '#d97a3c';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (t) => 1 - (1 - t) ** 3;
export const easeIO = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const box = (w, h, d, r = 0.03) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const cyl = (a, b, h, n = 28) => new THREE.CylinderGeometry(a, b, h, n);
export const std = (color, roughness = 0.7, metalness = 0, more = {}) => {
  const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
  m.name = `${m.color.getHexString()}|${roughness}|${metalness}`;
  return m;
};

// Collects many small shapes and joins the ones that share a material into a single mesh.
export class Bag {
  constructor() {
    this.sets = new Map();
  }
  add(mat, geo, p = [0, 0, 0], r = [0, 0, 0]) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(...p),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),
        new THREE.Vector3(1, 1, 1),
      ),
    );
    if (!this.sets.has(mat)) this.sets.set(mat, []);
    this.sets.get(mat).push(g);
    return this;
  }
  into(group) {
    for (const [mat, list] of this.sets) {
      const m = new THREE.Mesh(mergeGeometries(list), mat);
      m.castShadow = m.receiveShadow = true;
      group.add(m);
    }
    return group;
  }
}
export function canvasTexture(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return { c, x: c.getContext('2d'), t };
}

// Fine surface relief for the things that move: woven cloth, brushed metal, laid paper.
const grains = {};
export function grain(kind, times = 1) {
  if (!grains[kind]) {
    const N = 256,
      h = new Float32Array(N * N),
      { c, x, t } = canvasTexture(N, N),
      wrap = (a) => (a + N) % N;
    if (kind === 'cloth')
      for (let j = 0; j < N; j++)
        for (let i = 0; i < N; i++)
          h[j * N + i] =
            (Math.sin((i / N) * Math.PI * 64) * ((j >> 2) & 1 ? 1 : -1) * 0.5 +
              Math.sin((j / N) * Math.PI * 64) * ((i >> 2) & 1 ? 1 : -1) * 0.5) *
              0.7 +
            Math.random() * 0.8;
    else if (kind === 'metal')
      for (let j = 0; j < N; j++) {
        let v = 0;
        for (let i = 0; i < N; i++) {
          if (Math.random() < 0.06) v = Math.random();
          h[j * N + i] = v * 0.7 + Math.random() * 0.2;
        }
      }
    else {
      for (let k = 0; k < 2600; k++) {
        const a = Math.random() * 6.28,
          l = 8 + Math.random() * 20,
          sx = Math.random() * N,
          sy = Math.random() * N;
        for (let q = 0; q < l; q++)
          h[wrap(Math.floor(sy + Math.sin(a) * q)) * N + wrap(Math.floor(sx + Math.cos(a) * q))] += 0.35;
      }
      for (let i = 0; i < N * N; i++) h[i] += Math.random() * 0.4;
    }
    const d = x.createImageData(N, N),
      k = kind === 'metal' ? 0.25 : 0.7;
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const a = (h[j * N + i] - h[j * N + wrap(i + 1)]) * k,
          b = (h[j * N + i] - h[wrap(j + 1) * N + i]) * k,
          l = Math.hypot(a, b, 1),
          o = (j * N + i) * 4;
        d.data[o] = ((a / l) * 0.5 + 0.5) * 255;
        d.data[o + 1] = ((b / l) * 0.5 + 0.5) * 255;
        d.data[o + 2] = ((1 / l) * 0.5 + 0.5) * 255;
        d.data[o + 3] = 255;
      }
    x.putImageData(d, 0, 0);
    t.colorSpace = THREE.NoColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    grains[kind] = t;
  }
  let n = grains[kind];
  if (times !== 1) {
    n = n.clone();
    n.repeat.set(times, times);
    n.needsUpdate = true;
  }
  return { normalMap: n, normalScale: new THREE.Vector2(0.55, 0.55) };
}

// Handling marks: greasy smears, fingerprints and hairline scratches, kept in one roughness picture (green channel).
let marks;
export function handled(times = 1) {
  if (!marks) {
    const N = 512,
      { x, t } = canvasTexture(N, N),
      R = Math.random;
    x.fillStyle = 'rgb(0,150,0)';
    x.fillRect(0, 0, N, N);
    for (let i = 0; i < 70; i++) {
      const px = R() * N,
        py = R() * N,
        r = 25 + R() * 90,
        g = x.createRadialGradient(px, py, 0, px, py, r),
        v = R() < 0.6 ? 235 : 85;
      g.addColorStop(0, `rgba(0,${v},0,.4)`);
      g.addColorStop(1, `rgba(0,${v},0,0)`);
      x.fillStyle = g;
      x.fillRect(px - r, py - r, r * 2, r * 2);
    }
    for (let i = 0; i < 9; i++) {
      x.save();
      x.translate(R() * N, R() * N);
      x.rotate(R() * 6);
      x.scale(1, 1.4);
      for (let r = 2; r < 17; r += 2.6) {
        x.strokeStyle = `rgba(0,255,0,${0.35 + R() * 0.3})`;
        x.lineWidth = 1.2;
        x.beginPath();
        x.arc(R(), R() * 2, r, R() * 2, 4.5 + R() * 1.7);
        x.stroke();
      }
      x.restore();
    }
    for (let i = 0; i < 90; i++) {
      const a = R() * 6.28,
        l = 20 + R() * 130,
        px = R() * N,
        py = R() * N;
      x.strokeStyle = `rgba(0,255,0,${0.15 + R() * 0.5})`;
      x.lineWidth = 0.6 + R() * 0.7;
      x.beginPath();
      x.moveTo(px, py);
      x.quadraticCurveTo(
        px + Math.cos(a) * l * 0.5 + R() * 9,
        py + Math.sin(a) * l * 0.5,
        px + Math.cos(a) * l,
        py + Math.sin(a) * l,
      );
      x.stroke();
    }
    t.colorSpace = THREE.NoColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.needsUpdate = true;
    marks = t;
  }
  let m = marks;
  if (times !== 1) {
    m = m.clone();
    m.repeat.set(times, times);
    m.needsUpdate = true;
  }
  return m;
}
// Ambient occlusion held in the corners of the mesh: k(x, y, z) says how open each point is, 0 to 1.
export function occlude(root, k) {
  root.traverse((o) => {
    if (!o.isMesh || o.material.isShaderMaterial || !o.material.isMeshStandardMaterial) return;
    const p = o.geometry.attributes.position,
      c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const v = clamp(k(p.getX(i), p.getY(i), p.getZ(i)));
      c[i * 3] = v;
      c[i * 3 + 1] = v * v ** 0.12;
      c[i * 3 + 2] = v * v ** 0.2;
    }
    o.geometry.setAttribute('color', new THREE.BufferAttribute(c, 3));
    o.material.vertexColors = true;
  });
}

const ESSAY = [
  'When I was eleven, I took my',
  'grandfather’s radio apart to see',
  'where the voices lived. I never',
  'quite put it back together, but',
  'I kept the pieces, and the habit.',
  'Every project since has started',
  'the same way: open it up, look',
  'closely, and ask why.',
];

/* ---------- the essay and the pen ---------- */
// The sheets of paper are part of the still room; only the ink and the pen move. The whole text is drawn once and uncovered line by line.
export function makeEssay() {
  const group = new THREE.Group(),
    { c, x, t } = canvasTexture(840, 1160),
    FS = 58,
    LH = 98,
    X0 = 92,
    Y0 = 262;
  x.fillStyle = '#fff';
  x.fillRect(0, 0, c.width, c.height);
  x.font = `500 ${FS}px Caveat, cursive`;
  x.fillStyle = '#1b2f5a';
  const widths = ESSAY.map((l) => x.measureText(l).width),
    total = widths.reduce((a, b) => a + b, 0);
  ESSAY.forEach((l, i) => x.fillText(l, X0, Y0 + i * LH));
  t.needsUpdate = true;
  const geo = new THREE.PlaneGeometry(2.1, 2.9, 24, 30).rotateX(-Math.PI / 2),
    pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const k = Math.max(0, pos.getX(i) / 2.1 + pos.getZ(i) / 2.9 - 0.62);
    pos.setY(i, k * k * 3.2);
  }
  const ink = { map: { value: t }, line: { value: 0 }, upTo: { value: 0 } };
  const page = new THREE.Mesh(
    geo,
    new THREE.ShaderMaterial({
      uniforms: ink,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.ZeroFactor,
      blendDst: THREE.SrcColorFactor,
      vertexShader:
        'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `
    varying vec2 vUv; uniform sampler2D map; uniform float line, upTo; void main(){ vec2 p = vec2(vUv.x * 840., (1. - vUv.y) * 1160.); float row = floor((p.y - ${Y0 - 72}.) / ${LH}.);
      float on = row < line ? 1. : row > line ? 0. : 1. - smoothstep(upTo - 3., upTo + 3., p.x); gl_FragColor = vec4(mix(vec3(1.), texture2D(map, vUv).rgb, on * .92), 1.); }`,
    }),
  );
  page.position.y = 0.045;
  page.renderOrder = 1;
  group.add(page);

  const pen = new THREE.Group(),
    body = new THREE.Group();
  const lacquer = new THREE.MeshPhysicalMaterial({
      color: '#1b2f5a',
      roughness: 0.4,
      roughnessMap: handled(),
      metalness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    }),
    brass = std('#c99a55', 0.24, 1),
    steel = std('#d9dce2', 0.2, 1);
  new Bag()
    .add(steel, cyl(0.045, 0.004, 0.2, 20), [0, 0.1, 0])
    .add(lacquer, cyl(0.07, 0.05, 0.36, 28), [0, 0.38, 0])
    .add(brass, cyl(0.078, 0.078, 0.05, 28), [0, 0.58, 0])
    .add(lacquer, cyl(0.075, 0.082, 1.0, 28), [0, 1.1, 0])
    .add(brass, box(0.03, 0.62, 0.025, 0.01), [0, 1.3, 0.095])
    .add(brass, cyl(0.06, 0.076, 0.05, 28), [0, 1.62, 0])
    .add(lacquer, new THREE.SphereGeometry(0.06, 20, 12), [0, 1.645, 0])
    .into(body);
  body.rotation.set(0.5, 0, -0.62);
  pen.add(body);
  group.add(pen);
  const up = body.quaternion.clone(),
    flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, -0.12, 'YXZ'));
  return {
    group,
    // p: how much of the page has been written, from 0 to 1. Returns where the nib is.
    write(p) {
      let left = p * total,
        i = 0;
      while (i < ESSAY.length - 1 && left > widths[i]) {
        left -= widths[i];
        i++;
      }
      ink.line.value = i;
      ink.upTo.value = X0 + Math.min(left, widths[i]) + (left >= widths[i] ? 30 : 0) - (p ? 0 : 40);
      return [((X0 + Math.min(left, widths[i])) / c.width - 0.5) * 2.1, ((Y0 + i * LH - 12) / c.height - 0.5) * 2.9];
    },
    hold(k) {
      body.quaternion.slerpQuaternions(flat, up, k);
      body.position.y = 0.05 * (1 - k);
    },
    place(px, pz, lift = 0, wobble = 0) {
      pen.position.set(px, 0.04 + lift, pz + wobble);
    },
  };
}

/* ---------- the laptop ---------- */
export function makeLaptop() {
  const group = new THREE.Group();
  const alu = new THREE.MeshPhysicalMaterial({
    color: '#c3c7ce',
    roughness: 0.62,
    metalness: 0.9,
    roughnessMap: handled(),
    ...grain('metal'),
    normalScale: new THREE.Vector2(0.06, 0.06),
    anisotropy: 0.5,
    clearcoat: 0.25,
    clearcoatRoughness: 0.3,
  });
  const lid = new THREE.Group();
  lid.position.set(0, 0.1, -1.03);
  new Bag()
    .add(alu, box(3.1, 2.04, 0.06, 0.03), [0, 1.02, -0.02])
    .add(std('#0b0e14', 0.12), box(3.0, 1.94, 0.012, 0.005), [0, 1.02, 0.013])
    .into(lid);
  const { c, x, t } = canvasTexture(1160, 740);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.86, 1.8),
    new THREE.MeshBasicMaterial({ map: t, color: '#e3e6ec', toneMapped: false }),
  );
  screen.position.set(0, 1.03, 0.021);
  // the glass over the screen: clear from the front, a mirror at a slant (fresnel), and never quite clean
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(2.98, 1.92),
    new THREE.MeshPhysicalMaterial({
      color: '#000',
      roughness: 0.3,
      roughnessMap: handled(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      ior: 1.6,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.4,
    }),
  );
  glass.position.set(0, 1.03, 0.026);
  lid.add(screen, glass);
  group.add(lid);

  const tick = (px, py, s, col, lw) => {
    x.strokeStyle = col;
    x.lineWidth = lw;
    x.lineCap = x.lineJoin = 'round';
    x.beginPath();
    x.moveTo(px - s, py);
    x.lineTo(px - s * 0.25, py + s * 0.75);
    x.lineTo(px + s, py - s * 0.8);
    x.stroke();
  };
  const pill = (px, py, w, h, col) => {
    x.fillStyle = col;
    x.beginPath();
    x.roundRect(px, py, w, h, h / 2);
    x.fill();
  };
  const api = {
    group,
    lid,
    screen,
    sent: false,
    open(p) {
      lid.rotation.x = THREE.MathUtils.lerp(1.568, -0.3, p);
    },
    // p: 0 waiting to be sent, between 0 and 1 sending, 1 sent
    draw(p) {
      x.fillStyle = IVORY;
      x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = NAVY;
      x.fillRect(0, 0, c.width, 74);
      x.fillStyle = IVORY;
      x.font = '600 28px "Manrope Variable", sans-serif';
      x.textAlign = 'left';
      x.fillText('My application', 48, 47);
      if (p >= 1) {
        x.fillStyle = ORANGE;
        x.beginPath();
        x.arc(580, 270, 92, 0, 7);
        x.fill();
        tick(580, 272, 42, IVORY, 15);
        x.fillStyle = NAVY;
        x.textAlign = 'center';
        x.font = '104px "Instrument Serif", serif';
        x.fillText('Application sent', 580, 510);
        x.font = '500 34px "Manrope Variable", sans-serif';
        x.fillStyle = '#5d6473';
        x.fillText('Well done. Take a breath.', 580, 580);
      } else {
        x.fillStyle = NAVY;
        x.font = '84px "Instrument Serif", serif';
        x.fillText('Ready to send?', 48, 182);
        ['Personal essay', 'School transcript', 'Recommendation letters'].forEach((s, i) => {
          const y = 272 + i * 88;
          x.fillStyle = ORANGE;
          x.beginPath();
          x.arc(74, y, 25, 0, 7);
          x.fill();
          tick(74, y, 11, IVORY, 5);
          x.fillStyle = NAVY;
          x.font = '500 40px "Manrope Variable", sans-serif';
          x.fillText(s, 122, y + 14);
          x.fillStyle = 'rgba(14,26,48,.12)';
          x.fillRect(48, y + 43, 1064, 2);
        });
        pill(48, 578, 470, 104, p > 0 ? '#c9c2b6' : NAVY);
        if (p > 0) {
          x.save();
          x.beginPath();
          x.roundRect(48, 578, 470, 104, 52);
          x.clip();
          x.fillStyle = ORANGE;
          x.fillRect(48, 578, 470 * p, 104);
          x.restore();
        }
        x.fillStyle = IVORY;
        x.textAlign = 'center';
        x.font = '600 38px "Manrope Variable", sans-serif';
        x.fillText(p > 0 ? 'Sending…' : 'Submit application', 283, 643);
      }
      t.needsUpdate = true;
    },
  };
  api.draw(0);
  return api;
}

export function makeHat() {
  const group = new THREE.Group();
  const cloth = new THREE.MeshPhysicalMaterial({
    ...grain('cloth', 7),
    color: '#1b2b4d',
    roughness: 0.95,
    sheen: 1,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color('#5a6f9f'),
    side: THREE.DoubleSide,
  });
  const gold = std(ORANGE, 0.62, 0, grain('cloth', 3));
  const skull = new THREE.LatheGeometry(
    [
      [0.7, 0],
      [0.71, 0.03],
      [0.69, 0.22],
      [0.64, 0.4],
      [0.5, 0.46],
      [0, 0.47],
    ].map((p) => new THREE.Vector2(...p)),
    48,
  );
  new Bag()
    .add(cloth, skull)
    .add(cloth, box(1.92, 0.05, 1.92, 0.018), [0, 0.49, 0], [0, 0.5, 0])
    .add(gold, cyl(0.075, 0.085, 0.045, 24), [0, 0.535, 0])
    .into(group);
  // The cord runs from the button over the edge of the board; the tassel hangs from it.
  const edge = new THREE.Vector3(0.42, 0.53, 0.98);
  const cord = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.555, 0),
    new THREE.Vector3(0.2, 0.545, 0.48),
    new THREE.Vector3(0.405, 0.54, 0.94),
    edge,
  ]);
  const cordMesh = new THREE.Mesh(new THREE.TubeGeometry(cord, 24, 0.018, 8), gold);
  cordMesh.castShadow = true;
  group.add(cordMesh);
  const tassel = new THREE.Group();
  tassel.position.copy(edge);
  const b = new Bag()
    .add(gold, cyl(0.018, 0.018, 0.2, 8), [0, -0.1, 0])
    .add(gold, new THREE.SphereGeometry(0.06, 16, 12), [0, -0.22, 0])
    .add(gold, cyl(0.05, 0.055, 0.05, 16), [0, -0.27, 0]);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4,
      r = 0.05 * Math.sqrt((i + 0.5) / 26);
    b.add(
      gold,
      cyl(0.007, 0.007, 0.36, 5),
      [Math.cos(a) * r * 1.25, -0.46, Math.sin(a) * r * 1.25],
      [Math.sin(a) * r * 1.4, 0, -Math.cos(a) * r * 1.4],
    );
  }
  b.into(tassel);
  group.add(tassel);
  // dark where the cap meets the board, and at the rim
  occlude(group, (x, y, z) => (y < 0.47 ? 0.35 + 0.65 * clamp((0.47 - y) / 0.3) * (0.6 + 0.4 * clamp(y / 0.12)) : 1));
  return { group, tassel };
}
