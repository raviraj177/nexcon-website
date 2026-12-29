// Five real books. `cover` is the real front; `spine` is made from that front's own artwork and lettering.
// The three without them still wear plain stand-ins until photos arrive.
import * as THREE from 'three';
import { Bag, box, std, canvasTexture, grain, handled } from './things.js';

export const BOOKS = [
  {
    title: 'Conscience',
    author: 'Vedika Agarwal',
    link: 'https://amzn.in/d/0fNQK15P',
    shop: 'View on Amazon',
    h: 0.13,
    w: 1.95,
    d: 1.32,
    col: '#14182e',
    ink: '#1c1c28',
    cover: '/images/room/cover-conscience.jpg',
    spine: '/images/room/spine-conscience.jpg',
    mark: (x, h) => {
      x.textAlign = 'right';
      x.font = `600 ${h * 0.36}px "Manrope Variable", sans-serif`;
      x.fillText('Vedika Agarwal', 990, h * 0.54);
    },
  },
  {
    title: 'A Library of 19',
    author: 'Scholastic Writers Academy',
    link: 'https://amzn.in/d/0eUHlK37',
    shop: 'View on Amazon',
    h: 0.25,
    w: 2.2,
    d: 1.46,
    col: '#a9c9e8',
    ink: '#b5302f',
    cover: '/images/room/cover-library.jpg',
    spine: '/images/room/spine-library.jpg',
    mark: (x, h) => {
      x.font = `600 ${h * 0.56}px "Manrope Variable", sans-serif`;
      x.fillText('A LIBRARY OF 19', 54, h * 0.54);
    },
  },
  {
    title: 'College Essay Essentials',
    author: 'Ethan Sawyer',
    h: 0.29,
    w: 2.1,
    d: 1.4,
    col: '#ece5d4',
    ink: '#1c2a48',
  },
  {
    title: 'On Writing the College Application Essay',
    author: 'Harry Bauld',
    h: 0.27,
    w: 2.02,
    d: 1.32,
    col: '#d98a2f',
    ink: '#16233f',
  },
  {
    title: '50 Successful Harvard Application Essays',
    author: 'The Harvard Crimson',
    h: 0.31,
    w: 2.08,
    d: 1.38,
    col: '#3d5a4a',
    ink: '#f2ead8',
  },
];

const picture = (src) =>
  new Promise((done) => {
    if (!src) return done(null);
    const i = new Image();
    i.onload = () => done(i);
    i.onerror = () => done(null);
    i.src = src;
  });

export async function makeBooks() {
  const art = await Promise.all(BOOKS.map((b) => Promise.all([picture(b.cover), picture(b.spine)])));
  const group = new THREE.Group(),
    leaves = canvasTexture(64, 256),
    pages = std('#fff', 0.95, 0, { map: leaves.t }),
    books = [];
  // A Library of 19 is always at the bottom and Conscience always on top; the three between them are shuffled on every visit
  const order = [
    1,
    ...[2, 3, 4]
      .map((n) => [Math.random(), n])
      .sort((a, b) => a[0] - b[0])
      .map((a) => a[1]),
    0,
  ];
  leaves.x.fillStyle = '#e8dcc3';
  leaves.x.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 256; i += 3) {
    leaves.x.fillStyle = `rgba(90,66,40,${0.12 + Math.random() * 0.3})`;
    leaves.x.fillRect(0, i, 64, 1);
  }
  let y = 0;
  order.forEach((n, k) => {
    const s = BOOKS[n],
      [front, back] = art[n],
      g = new THREE.Group(),
      cover = std(s.col, 0.8, 0, { ...grain('paper', 2), roughnessMap: handled() });
    new Bag()
      .add(cover, box(s.w, 0.022, s.d, 0.008), [0, 0.011, 0])
      .add(cover, box(s.w, 0.022, s.d, 0.008), [0, s.h - 0.011, 0])
      .add(cover, box(s.w, s.h, 0.04, 0.015), [0, s.h / 2, s.d / 2 - 0.02])
      .add(pages, new THREE.BoxGeometry(s.w - 0.05, s.h - 0.04, s.d - 0.06), [0, s.h / 2, -0.01])
      .into(g);
    const { c, x, t } = canvasTexture(1024, 1024),
      sh = Math.round((1024 * s.h) / s.w),
      top = 180;
    x.fillStyle = s.col;
    x.fillRect(0, 0, 1024, 1024);
    x.fillStyle = s.ink;
    x.textBaseline = 'middle';
    // spine strip at the top of the canvas
    if (back) {
      x.drawImage(back, 0, 0, 1024, sh);
      s.mark(x, sh);
    } else {
      let fs = Math.min(sh * 0.62, 92);
      x.font = `${fs}px "Instrument Serif", serif`;
      while (x.measureText(s.title).width > 640) {
        fs -= 2;
        x.font = `${fs}px "Instrument Serif", serif`;
      }
      x.fillText(s.title, 50, sh * 0.53);
      x.textAlign = 'right';
      x.font = `500 ${Math.min(30, sh * 0.34)}px "Manrope Variable", sans-serif`;
      x.fillText(s.author.split(' ').pop(), 976, sh * 0.53);
    }
    // front cover, lying with its top edge to the left
    const L = 1024 - top,
      CW = L * (s.w / s.d) > 1024 ? 1024 : L * (s.w / s.d),
      CH = CW * (s.d / s.w); // along the spine, across
    x.save();
    x.translate(0, top + CH);
    x.rotate(-Math.PI / 2);
    x.textAlign = 'left'; // now x runs across the cover, y runs down it
    if (front) x.drawImage(front, 0, 0, CH, CW);
    else {
      x.globalAlpha = 0.5;
      x.strokeStyle = s.ink;
      x.lineWidth = 3;
      x.strokeRect(34, 34, CH - 68, CW - 68);
      x.globalAlpha = 1;
      x.font = '92px "Instrument Serif", serif';
      const words = s.title.split(' '),
        rows = [''];
      for (const w of words) {
        const a = `${rows.at(-1)} ${w}`.trim();
        if (x.measureText(a).width > CH - 150) rows.push(w);
        else rows[rows.length - 1] = a;
      }
      rows.forEach((r, i) => x.fillText(r, 74, 160 + i * 92));
      x.font = '500 34px "Manrope Variable", sans-serif';
      x.fillText(s.author, 74, CW - 100, CH - 150);
    }
    x.restore();
    // handling: corners rubbed pale, a soft crease by the spine, darker where the covers meet their neighbours
    const g1 = x.createLinearGradient(0, 0, 0, sh);
    g1.addColorStop(0, 'rgba(20,12,6,.42)');
    g1.addColorStop(0.2, 'rgba(20,12,6,0)');
    g1.addColorStop(0.78, 'rgba(20,12,6,0)');
    g1.addColorStop(1, 'rgba(20,12,6,.5)');
    x.fillStyle = g1;
    x.fillRect(0, 0, 1024, sh);
    for (let i = 0; i < 46; i++) {
      const e = i % 4,
        a = Math.random() ** 2 * 0.5,
        q = Math.random() < 0.5 ? a : 1 - a,
        px = e < 2 ? q * CW : e === 2 ? 1 : CW - 2,
        py = e < 2 ? (e ? CH - 2 : 1) : q * CH;
      x.fillStyle = `rgba(240,230,212,${0.12 + Math.random() * 0.3})`;
      x.beginPath();
      x.ellipse(px, top + py, 2 + Math.random() * (e < 2 ? 9 : 3), 1 + Math.random() * (e < 2 ? 2 : 8), 0, 0, 7);
      x.fill();
    }
    const g2 = x.createLinearGradient(0, top + CH - 46, 0, top + CH);
    g2.addColorStop(0, 'rgba(20,12,6,0)');
    g2.addColorStop(0.35, 'rgba(20,12,6,.2)');
    g2.addColorStop(0.5, 'rgba(255,245,230,.1)');
    g2.addColorStop(1, 'rgba(20,12,6,.1)');
    x.fillStyle = g2;
    x.fillRect(0, top + CH - 46, CW, 46);
    t.needsUpdate = true;
    const plane = (geo, u1, v0, v1) => {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * u1, v0 + uv.getY(i) * (v1 - v0));
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshPhysicalMaterial({
          map: t,
          roughness: 0.75,
          roughnessMap: handled(),
          ...grain('paper', 2),
          clearcoat: front ? 0.55 : 0.3,
          clearcoatRoughness: 0.28,
          ior: 1.5,
        }),
      );
      m.receiveShadow = true;
      m.castShadow = false;
      g.add(m);
      return m;
    };
    plane(new THREE.PlaneGeometry(s.w - 0.03, s.h - 0.012), 1, 1 - sh / 1024, 1).position.set(
      0,
      s.h / 2,
      s.d / 2 + 0.002,
    );
    const f = plane(new THREE.PlaneGeometry(s.w - 0.02, s.d - 0.02), CW / 1024, 1 - (top + CH) / 1024, 1 - top / 1024);
    f.rotation.x = -Math.PI / 2;
    f.position.y = s.h + 0.002;
    Object.assign(f.material, { emissive: new THREE.Color('#ffe9cf'), emissiveMap: t, emissiveIntensity: 0 });
    g.userData = {
      n,
      cover: f.material,
      x: (((k * 37) % 5) - 2) * 0.03,
      y,
      z: (1.46 - s.d) / 2 - (k % 2) * 0.03,
      r: (((k * 53) % 7) - 3) * 0.014,
    }; // spines line up at the front so every title can be read
    g.position.set(g.userData.x, y, g.userData.z);
    g.rotation.y = g.userData.r;
    y += s.h + 0.004;
    group.add(g);
    books.push(g);
  });
  return { group, books, top: y };
}
