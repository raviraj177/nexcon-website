// Seventeen campuses as small massing models, built from bird's-eye photos.
// They share one ground size and one front (+z), so every hologram is seen from the same angle in the sky.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const R = 1.72; // radius of the ground disc
// how a surface is drawn: 0 wall with windows, 1 plain, 2 glass, 3 water, 4 tree, 5 lawn
export class Site {
  constructor() {
    this.solid = [];
    this.lines = [];
    this.rand = 1;
  }
  rnd() {
    this.rand = (this.rand * 16807) % 2147483647;
    return this.rand / 2147483647;
  }
  put(geo, kind, x, y, z, r = 0, edge = 28) {
    geo.rotateY(r).translate(x, y, z);
    if (edge) this.lines.push(new THREE.EdgesGeometry(geo, edge).attributes.position.array);
    const g = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.setAttribute('kind', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(kind), 1));
    this.solid.push(g);
    return this;
  }
  box(x, z, w, d, h, { r = 0, y = 0, k = 0 } = {}) {
    return this.put(new THREE.BoxGeometry(w, h, d), k, x, y + h / 2, z, r);
  }
  cyl(x, z, a, h, { y = 0, top = a, k = 0, n = 28, sx = 1, sz = 1, r = 0 } = {}) {
    return this.put(new THREE.CylinderGeometry(top, a, h, n).scale(sx, 1, sz), k, x, y + h / 2, z, r, n > 12 ? 40 : 20);
  }
  dome(x, z, a, { y = 0, k = 2, cut = Math.PI / 2, sy = 1 } = {}) {
    return this.put(new THREE.SphereGeometry(a, 20, 10, 0, Math.PI * 2, 0, cut).scale(1, sy, 1), k, x, y, z, 0, 5);
  }
  gable(x, z, w, d, h, { r = 0, y = 0, k = 1 } = {}) {
    // ridge runs along x
    const s = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]);
    return this.put(
      new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(Math.PI / 2),
      k,
      x,
      y,
      z,
      r,
    );
  }
  hall(x, z, w, d, h, rh = 0.1, r = 0) {
    return this.box(x, z, w, d, h, { r }).gable(x, z, w + 0.04, d + 0.04, rh, { r, y: h });
  }
  shape(pts, h, { y = 0, k = 0, curve = false } = {}) {
    // pts are [x, z] seen from above
    const v = pts.map(([x, z]) => new THREE.Vector2(x, -z));
    const s = new THREE.Shape(curve ? new THREE.SplineCurve([...v, v[0]]).getPoints(48) : v);
    return this.put(
      new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2),
      k,
      0,
      y,
      0,
      0,
      curve ? 40 : 20,
    );
  }
  flat(pts, k, curve) {
    return this.shape(pts, 0.012, { y: 0.004, k, curve });
  }
  tree(x, z, s = 1) {
    return this.put(
      new THREE.IcosahedronGeometry(0.075 * s, 0).scale(1, 1.15, 1),
      4,
      x,
      0.085 * s,
      z,
      this.rnd() * 6,
      0,
    );
  }
  grove(x0, x1, z0, z1, n, s = 1) {
    for (let i = 0; i < n; i++) {
      const x = x0 + (x1 - x0) * this.rnd(),
        z = z0 + (z1 - z0) * this.rnd();
      if (Math.hypot(x, z) < R - 0.08) this.tree(x, z, s * (0.7 + this.rnd() * 0.6));
    }
    return this;
  }
}

export const CAMPUSES = [
  [
    'Ashoka University',
    (s) => {
      for (let i = 0; i < 5; i++) {
        const a = -0.42 + i * 0.27,
          x = -0.42 + i * 0.4,
          z = 0.42 - i * i * 0.012 - i * 0.1;
        s.box(x, z, 0.2, 0.62, 0.26 + i * 0.035, { r: a * 0.5 + 0.35 });
        s.box(x + 0.12, z - 0.24, 0.24, 0.13, 0.36 + i * 0.03, { r: 0.35 });
      }
      s.box(0.42, 0.5, 2.0, 0.05, 0.07, { r: 0.24, k: 1 });
      for (const [x, z] of [
        [-1.18, 0.1],
        [-0.52, -0.62],
        [0.1, -0.92],
        [0.62, -0.78],
      ]) {
        s.box(x, z, 0.24, 0.24, 0.62)
          .box(x + 0.22, z + 0.12, 0.26, 0.2, 0.42)
          .box(x + 0.1, z - 0.24, 0.2, 0.2, 0.74);
      }
      s.box(-0.95, 0.78, 0.62, 0.24, 0.24, { r: -0.6 });
      s.grove(-1.6, 1.6, 0.95, 1.6, 26).grove(-1.6, -1.2, -0.6, 0.6, 8).grove(-1, 1.4, -1.5, -1.2, 14);
    },
  ],
  [
    'Arizona State University',
    (s) => {
      s.box(-0.72, -0.18, 1.3, 0.36, 0.3, { r: 0.2 })
        .box(-0.72, -0.24, 1.2, 0.24, 0.1, { r: 0.2, y: 0.3, k: 1 })
        .box(-0.08, -0.36, 0.3, 0.4, 0.42, { r: 0.2 });
      s.box(0.5, -0.28, 0.62, 0.36, 0.44, { r: -0.22 })
        .box(1.06, -0.12, 0.5, 0.36, 0.4, { r: -0.22 })
        .box(0.78, -0.02, 1.0, 0.12, 0.1, { r: -0.22, k: 2 });
      for (const [x, z] of [
        [-0.3, 0],
        [0.3, 0],
        [-0.3, 0.5],
        [0.3, 0.5],
      ])
        s.cyl(0.42 + x, 0.5 + z, 0.012, 0.3, { k: 1, n: 6 });
      s.box(0.42, 0.5, 0.64, 0.025, 0.02, { y: 0.3, k: 1 })
        .box(0.42, 1.0, 0.64, 0.025, 0.02, { y: 0.3, k: 1 })
        .box(0.11, 0.75, 0.025, 0.52, 0.02, { y: 0.3, k: 1 })
        .box(0.73, 0.75, 0.025, 0.52, 0.02, { y: 0.3, k: 1 })
        .box(0.42, 0.75, 0.22, 0.18, 0.03, { k: 3 });
      for (const [x, z, w, h] of [
        [-1.05, -0.85, 0.5, 0.2],
        [-0.4, -0.95, 0.45, 0.26],
        [0.2, -0.95, 0.5, 0.2],
        [0.8, -0.9, 0.4, 0.3],
        [-0.2, -1.4, 0.5, 0.3],
        [0.45, -1.38, 0.24, 0.5],
      ])
        s.box(x, z, w, 0.26, h);
      s.grove(-1.4, 0.0, 0.35, 1.5, 34).grove(0.85, 1.5, 0.3, 0.9, 9, 0.7);
    },
  ],
  [
    'Berklee College of Music',
    (s) => {
      s.shape(
        [
          [-0.95, -0.1],
          [-0.72, 0.42],
          [-0.12, 0.66],
          [0.12, 0.66],
          [0.62, 0.28],
          [0.5, -0.25],
        ],
        0.42,
      ).shape(
        [
          [-1, -0.12],
          [-0.76, 0.46],
          [-0.13, 0.71],
          [0.14, 0.71],
          [0.67, 0.29],
          [0.53, -0.28],
        ],
        0.05,
        { y: 0.42, k: 1 },
      );
      for (let i = 0; i < 5; i++)
        s.cyl(-0.72 + i * 0.14, 0.47 + i * 0.055, 0.022, 0.38, { k: 1, n: 8 }).cyl(
          0.19 + i * 0.105,
          0.64 - i * 0.078,
          0.022,
          0.38,
          { k: 1, n: 8 },
        );
      s.cyl(0, 0.62, 0.09, 0.05, { y: 0.47, k: 1 });
      s.box(0.84, 0.04, 0.34, 0.5, 0.5, { r: 0.6 }).box(1.12, -0.2, 0.36, 0.5, 0.44, { r: 0.6 });
      s.box(-0.95, -0.9, 0.44, 0.4, 1.7)
        .box(-0.95, -0.9, 0.38, 0.34, 0.08, { y: 1.7, k: 1 })
        .cyl(-0.95, -0.9, 0.012, 0.3, { y: 1.78, k: 1, n: 5 });
      s.box(-0.3, -0.85, 0.6, 0.3, 0.7).box(0.95, -0.85, 0.42, 0.42, 1.25, { r: 0.5, k: 2 });
      s.grove(-1.4, -1.1, 0.2, 0.7, 5).grove(0.7, 1.4, 0.5, 0.8, 6).grove(-0.9, 0.9, 1.15, 1.4, 7, 0.7);
    },
  ],
  [
    'Fordham University',
    (s) => {
      s.box(0, 0, 2.1, 0.42, 0.42)
        .box(0, 0.12, 0.5, 0.42, 0.56)
        .box(-0.98, 0.08, 0.34, 0.6, 0.48)
        .box(0.98, 0.08, 0.34, 0.6, 0.48)
        .box(0, -0.45, 0.6, 0.6, 0.4);
      s.box(0, -0.14, 0.42, 0.42, 1.25);
      for (const [x, z] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ]) {
        s.cyl(x * 0.21, -0.14 + z * 0.21, 0.065, 1.4, { k: 1, n: 8 }).cyl(x * 0.25, 0.12 + z * 0.21, 0.05, 0.68, {
          k: 1,
          n: 8,
        });
        for (const c of [-0.98, 0.98]) s.cyl(c + x * 0.17, 0.08 + z * 0.3, 0.045, 0.58, { k: 1, n: 8 });
      }
      s.box(0, 0.5, 0.5, 0.4, 0.05, { k: 1 }).flat(
        [
          [-0.8, 0.75],
          [0.8, 0.75],
          [0.62, 1.45],
          [-0.62, 1.45],
        ],
        5,
      );
      s.grove(-1.55, -0.75, 0.5, 1.3, 20).grove(0.8, 1.5, 0.5, 1.3, 16).grove(-1.4, 1.4, -1.4, -0.85, 22);
    },
  ],
  [
    'London School of Economics',
    (s) => {
      s.shape(
        [
          [-0.2, -0.1],
          [0.45, -0.3],
          [0.8, 0.1],
          [0.55, 0.5],
          [0, 0.5],
        ],
        0.52,
      ).dome(0.32, 0.1, 0.26, { y: 0.52, sy: 0.45 });
      s.shape(
        [
          [-1.0, -0.5],
          [-0.62, -0.75],
          [-0.4, -0.35],
          [-0.62, -0.05],
          [-0.95, -0.12],
        ],
        0.66,
        { k: 0 },
      ).shape(
        [
          [-0.95, -0.45],
          [-0.66, -0.62],
          [-0.5, -0.36],
          [-0.66, -0.16],
        ],
        0.12,
        { y: 0.66, k: 1 },
      );
      s.shape(
        [
          [-1.15, 0.15],
          [-0.35, 0.15],
          [-0.2, 0.75],
          [-0.75, 1.0],
          [-1.15, 0.7],
        ],
        0.44,
      ).shape(
        [
          [-0.85, 0.32],
          [-0.5, 0.32],
          [-0.45, 0.62],
          [-0.82, 0.68],
        ],
        0.16,
        { y: 0.44 },
      );
      s.shape(
        [
          [0.0, 0.72],
          [0.95, 0.62],
          [1.15, 0.95],
          [0.6, 1.3],
          [-0.1, 1.2],
        ],
        0.4,
      ).box(0.5, 0.95, 0.4, 0.2, 0.1, { y: 0.4, k: 1 });
      s.box(0.05, -0.75, 0.6, 0.4, 0.5, { r: 0.3 })
        .box(0.8, -0.7, 0.5, 0.5, 0.42, { r: 0.3 })
        .box(1.2, -0.1, 0.4, 0.6, 0.48, { r: 0.3 })
        .hall(0.3, -1.25, 1.0, 0.3, 0.36, 0.12, 0.15)
        .hall(-0.7, -1.15, 0.6, 0.3, 0.42, 0.12, 0.3);
      s.grove(-1.55, -1.28, -0.7, 0.8, 9, 0.8).grove(-0.6, 0.1, 1.3, 1.5, 5, 0.8);
    },
  ],
  [
    'Northeastern University',
    (s) => {
      const p = [
        [0.58, 0],
        [0.63, 0.14],
        [0.65, 0.32],
        [0.63, 0.5],
        [0.58, 0.64],
        [0, 0.64],
      ].map((q) => new THREE.Vector2(...q));
      s.put(new THREE.LatheGeometry(p, 48).scale(1.45, 1, 0.8), 2, 0, 0, 0.12, 0, 22);
      for (let i = 0; i < 3; i++)
        s.cyl(-0.32 + i * 0.32, 0.05, 0.13, 0.09 + (i === 1) * 0.04, { y: 0.64, k: 1, n: 20 });
      s.box(0.45, -0.62, 1.6, 0.4, 0.82).box(-0.75, -0.72, 0.5, 0.4, 0.6);
      s.box(-0.9, -1.2, 0.22, 0.22, 1.5)
        .box(-0.6, -1.28, 0.26, 0.22, 1.32)
        .cyl(-0.6, -1.28, 0.01, 0.2, { y: 1.32, k: 1, n: 5 })
        .box(0.35, -1.3, 0.28, 0.2, 1.2, { k: 2 });
      s.box(-1.4, -0.1, 0.28, 0.7, 0.34).flat(
        [
          [-1.4, 0.9],
          [-0.6, 0.78],
          [0.6, 0.82],
          [1.4, 0.98],
          [0.9, 1.4],
          [-0.9, 1.4],
        ],
        5,
      );
      s.grove(-1.2, 1.2, 0.85, 1.35, 24, 0.7).grove(-1.2, -0.95, 0.3, 0.7, 4);
    },
  ],
  [
    'Northwestern University',
    (s) => {
      s.flat(
        [
          [-1.7, -0.1],
          [-1.5, -0.8],
          [-0.9, -1.4],
          [0, -1.68],
          [0.9, -1.4],
          [0.2, -1.0],
          [-0.5, -0.75],
          [-1.1, -0.1],
          [-1.35, 0.8],
        ],
        3,
      ).flat(
        [
          [-0.35, -0.5],
          [0.3, -0.75],
          [1.0, -0.6],
          [1.3, -0.3],
          [0.6, -0.25],
          [-0.1, -0.25],
        ],
        3,
        true,
      );
      s.shape(
        [
          [-1.15, 0.5],
          [-0.95, 0.35],
          [-0.35, 0.3],
          [-0.3, -0.02],
          [-0.1, -0.12],
          [0.02, 0.1],
          [0.05, 0.25],
          [0.5, -0.05],
          [0.72, 0.0],
          [0.7, 0.2],
          [0.18, 0.62],
          [0.12, 0.95],
          [-0.08, 1.05],
          [-0.28, 0.95],
          [-0.32, 0.72],
          [-0.95, 0.78],
          [-1.15, 0.68],
        ],
        0.42,
        { k: 2, curve: true },
      );
      s.shape(
        [
          [-0.95, 0.52],
          [-0.3, 0.45],
          [-0.15, 0.1],
          [0.0, 0.35],
          [0.5, 0.08],
          [0.08, 0.55],
          [0, 0.85],
          [-0.15, 0.85],
          [-0.2, 0.62],
        ],
        0.06,
        { y: 0.42, k: 1 },
      );
      s.box(1.0, 0.18, 0.5, 0.18, 0.26, { r: 0.4 })
        .box(1.28, 0.02, 0.2, 0.4, 0.26, { r: 0.4 })
        .box(1.05, 0.95, 0.6, 0.4, 0.4)
        .box(1.25, 0.52, 0.4, 0.3, 0.32)
        .box(0.75, -1.05, 0.4, 0.2, 0.26)
        .box(1.15, -0.85, 0.36, 0.22, 0.3);
      s.cyl(0.55, 0.82, 0.2, 0.02, { k: 5 });
      s.grove(-0.95, -0.3, -0.62, -0.2, 14).grove(0.45, 0.8, 0.6, 1.1, 5, 0.7).grove(0.2, 1.3, -1.4, -1.15, 9);
    },
  ],
  [
    'New York University',
    (s) => {
      s.hall(0.28, -0.28, 1.0, 0.32, 0.46, 0.15, 0.0)
        .hall(-0.12, 0.12, 0.62, 0.3, 0.46, 0.14, Math.PI / 2)
        .hall(0.72, 0.42, 0.98, 0.46, 0.5, 0.2, Math.PI / 2)
        .box(0.72, 0.4, 0.2, 0.3, 0.16, { y: 0.56, k: 2 });
      s.box(0.72, 0.1, 0.1, 0.08, 0.2, { y: 0.58, k: 1 }).box(0.4, -0.28, 0.08, 0.1, 0.2, { y: 0.5, k: 1 });
      s.box(-0.25, -0.85, 0.5, 0.42, 0.68)
        .gable(-0.25, -0.85, 0.5, 0.42, 0.16, { y: 0.68 })
        .box(-0.68, -0.7, 0.2, 0.2, 0.62)
        .cyl(-0.68, -0.7, 0.06, 0.24, { y: 0.62, k: 1, n: 8 });
      s.box(0.65, -0.88, 0.95, 0.4, 0.72)
        .box(0.7, -0.88, 0.5, 0.3, 0.12, { y: 0.72 })
        .box(1.32, -0.25, 0.3, 0.7, 0.5)
        .box(0.2, -1.4, 0.5, 0.24, 0.85)
        .box(-0.55, -1.38, 0.3, 0.24, 0.6);
      s.flat(
        [
          [-1.66, -0.4],
          [-0.85, -1.0],
          [-0.5, 1.45],
          [-1.1, 1.25],
          [-1.6, 0.6],
        ],
        5,
      )
        .grove(-1.55, -0.62, -0.7, 1.35, 44, 1.15)
        .grove(0.1, 0.4, 0.1, 0.6, 5, 0.8);
    },
  ],
  [
    'O.P. Jindal Global University',
    (s) => {
      s.box(0, 0.72, 1.3, 0.3, 0.2, { k: 2 }).shape(
        [
          [-1.0, 1.0],
          [1.0, 1.0],
          [0.62, 0.62],
          [-0.62, 0.62],
        ],
        0.045,
        { y: 0.24, k: 1 },
      );
      s.shape(
        [
          [-0.72, 0.62],
          [-0.16, 0.62],
          [-0.22, 0.12],
          [-0.55, 0.12],
        ],
        0.045,
        { y: 0.25, k: 1 },
      ).shape(
        [
          [0.16, 0.62],
          [0.72, 0.62],
          [0.55, 0.12],
          [0.22, 0.12],
        ],
        0.045,
        { y: 0.25, k: 1 },
      );
      for (const x of [-0.85, -0.5, 0.5, 0.85]) s.cyl(x, 0.95, 0.015, 0.24, { k: 1, n: 6 });
      s.cyl(-0.95, -0.35, 0.52, 0.36, { k: 2, top: 0.56, sz: 0.75 }).cyl(-0.95, -0.35, 0.62, 0.04, {
        y: 0.4,
        k: 1,
        sz: 0.75,
      });
      s.box(0.45, -0.88, 1.5, 0.42, 0.42)
        .box(0.15, -0.88, 0.6, 0.55, 0.035, { y: 0.52, k: 1 })
        .box(0.85, -0.88, 0.6, 0.55, 0.035, { y: 0.52, k: 1 })
        .box(0.15, -0.88, 0.46, 0.34, 0.1, { y: 0.42, k: 2 })
        .box(0.85, -0.88, 0.46, 0.34, 0.1, { y: 0.42, k: 2 });
      s.cyl(1.25, -0.1, 0.014, 1.25, { k: 1, n: 6 }).box(1.36, -0.1, 0.22, 0.008, 0.14, { y: 1.08, k: 1 });
      s.box(0, -0.25, 0.12, 0.75, 0.012, { k: 3 })
        .grove(-0.38, -0.1, -0.55, 0.05, 7, 0.8)
        .grove(0.1, 0.95, -0.55, 0.0, 16, 0.9)
        .grove(-1.4, -0.95, 0.35, 0.9, 9)
        .grove(-0.9, 0.9, 1.2, 1.5, 14, 0.9);
    },
  ],
  [
    'University of Pittsburgh',
    (s) => {
      s.box(0, 0.1, 1.1, 0.9, 0.24)
        .box(0, 0.05, 0.74, 0.66, 0.62)
        .box(0, 0.02, 0.54, 0.5, 1.12)
        .box(0, 0, 0.4, 0.38, 1.72)
        .box(0, 0, 0.3, 0.28, 1.95)
        .cyl(0, 0, 0.01, 0.22, { y: 1.95, k: 1, n: 5 });
      for (const [x, z] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        s.box(x * 0.2, z * 0.19, 0.07, 0.07, 1.82, { k: 1 })
          .box(x * 0.28, 0.02 + z * 0.25, 0.08, 0.08, 1.2, { k: 1 })
          .box(x * 0.38, 0.05 + z * 0.33, 0.09, 0.09, 0.7, { k: 1 });
      s.hall(1.22, 0.0, 0.34, 0.7, 0.3, 0.06)
        .box(-0.95, -0.35, 0.5, 0.36, 0.36)
        .box(-1.2, 0.35, 0.4, 0.5, 0.24)
        .box(-0.75, -0.95, 0.4, 0.3, 0.42)
        .box(-0.3, -1.2, 0.36, 0.26, 0.34)
        .box(0.45, -1.1, 0.46, 0.28, 0.3)
        .cyl(-1.25, -0.72, 0.12, 0.6)
        .cyl(-1.0, -0.88, 0.12, 0.6);
      s.gable(-0.55, 1.02, 0.4, 0.26, 0.3, { k: 1 })
        .grove(-0.75, -0.5, -0.2, 0.7, 7)
        .grove(0.65, 1.3, 0.5, 1.2, 16)
        .grove(-1.2, 0.6, 0.95, 1.5, 18)
        .grove(0.6, 1.2, -0.85, -0.5, 7);
    },
  ],
  [
    'Singapore Management University',
    (s) => {
      s.dome(0.62, 0.22, 0.62, { y: 0.12, cut: Math.PI * 0.62, sy: 0.95 });
      s.box(-0.5, -0.12, 1.5, 0.62, 0.42, { r: -0.2 })
        .box(-0.55, -0.22, 1.2, 0.36, 0.08, { r: -0.2, y: 0.42, k: 1 })
        .box(-0.35, -0.62, 1.7, 0.12, 0.56, { r: -0.2, k: 2 })
        .box(-0.2, 0.28, 0.8, 0.12, 0.5, { r: -0.2, k: 2 });
      s.shape(
        [
          [-0.42, 0.62],
          [0.5, 0.75],
          [0.42, 1.24],
          [0.26, 1.3],
        ],
        0.03,
        { y: 0.26, k: 1 },
      )
        .cyl(0.36, 1.18, 0.014, 0.26, { k: 1, n: 6 })
        .cyl(-0.32, 0.66, 0.014, 0.26, { k: 1, n: 6 });
      s.box(-0.85, -1.18, 0.26, 0.24, 1.2)
        .box(-0.2, -1.32, 0.32, 0.22, 0.75)
        .box(0.2, -1.35, 0.18, 0.18, 1.3)
        .box(0.45, -1.3, 0.2, 0.2, 1.42)
        .box(0.8, -1.2, 0.26, 0.22, 0.95);
      s.grove(-1.3, -0.55, 0.55, 1.3, 26, 1.1).grove(1.15, 1.6, -0.5, 0.8, 14, 1.2).grove(0.2, 1.1, -0.9, -0.55, 10);
    },
  ],
  [
    'Srishti Manipal',
    (s) => {
      for (let i = 0; i < 4; i++) {
        s.box(-0.95 + i * 0.13, 0.62 - i * 0.44, 0.44, 0.4, 0.62 - (i % 2) * 0.09, { r: -0.28 }).box(
          -0.72 + i * 0.13,
          0.62 - i * 0.44,
          0.1,
          0.16,
          0.44,
          { r: -0.28, y: 0.08, k: 1 },
        );
        s.box(0.95 - i * 0.13, 0.42 - i * 0.44, 0.46, 0.4, 0.62 + (i % 2) * 0.08, { r: 0.28 }).box(
          0.7 - i * 0.13,
          0.42 - i * 0.44,
          0.1,
          0.16,
          0.44,
          { r: 0.28, y: 0.08, k: 1 },
        );
      }
      s.box(-1.0, 0.7, 0.2, 0.2, 0.18, { y: 0.62 })
        .box(0.72, 0.3, 0.2, 0.2, 0.2, { y: 0.62 })
        .cyl(0.72, 0.3, 0.02, 0.4, { y: 0.82, top: 0.004, k: 1, n: 4 });
      s.box(0, -1.15, 0.7, 0.3, 0.55);
      s.flat(
        [
          [-0.5, 1.4],
          [0.45, 1.35],
          [0.32, 0.75],
          [-0.4, 0.7],
        ],
        5,
        true,
      )
        .flat(
          [
            [-0.28, 0.5],
            [0.22, 0.55],
            [0.18, 0.2],
            [-0.18, 0.15],
          ],
          5,
          true,
        )
        .flat(
          [
            [-0.16, 0],
            [0.14, 0],
            [0.1, -0.5],
            [-0.1, -0.5],
          ],
          5,
          true,
        );
      s.grove(-0.35, 0.35, 0.7, 1.3, 7, 0.7)
        .grove(-0.15, 0.15, -0.6, 0.4, 6, 0.6)
        .grove(-1.4, -0.7, 1.05, 1.3, 5)
        .grove(0.8, 1.4, 0.85, 1.1, 5);
    },
  ],
  [
    'Texas A&M University',
    (s) => {
      s.box(0, 0.88, 1.95, 0.62, 0.32)
        .box(-0.35, 0.88, 0.7, 0.4, 0.02, { y: 0.33, k: 1 })
        .box(0.42, 0.88, 0.5, 0.4, 0.02, { y: 0.33, k: 1 })
        .box(0.9, 1.0, 0.16, 0.3, 0.12, { y: 0.32 })
        .box(-0.9, 1.0, 0.14, 0.2, 0.1, { y: 0.32 });
      s.cyl(0.28, 0.12, 0.19, 0.82, { k: 1, top: 0.17, n: 20 })
        .cyl(0.28, 0.12, 0.17, 0.12, { y: 0.82, top: 0.27, k: 1 })
        .cyl(0.28, 0.12, 0.27, 0.14, { y: 0.94, k: 1 })
        .dome(0.28, 0.12, 0.27, { y: 1.08, k: 1, sy: 0.35 });
      s.cyl(-0.42, 0.05, 0.045, 1.05, { top: 0.03, k: 1, n: 10 })
        .box(-0.55, 0.3, 0.5, 0.26, 0.2)
        .box(-0.2, -0.02, 0.24, 0.26, 0.26)
        .box(-0.85, 0.05, 0.3, 0.3, 0.18);
      const o = [
        [0.95, 0],
        [1.0, 0.44],
        [0.6, 0.12],
        [0.55, 0.05],
      ].map((q) => new THREE.Vector2(...q));
      s.put(new THREE.LatheGeometry(o, 28).scale(0.86, 1, 0.46), 0, 0.02, 0, -0.98, 0, 0)
        .cyl(0.02, -0.98, 0.88, 0.02, { y: 0.45, k: 1, n: 36, sz: 0.54 })
        .cyl(0.02, -0.98, 0.5, 0.02, { y: 0.47, k: 5, n: 36, sz: 0.5 })
        .box(0.02, -0.52, 1.0, 0.1, 0.4)
        .flat(
          [
            [-0.4, -1.12],
            [0.44, -1.12],
            [0.44, -0.84],
            [-0.4, -0.84],
          ],
          5,
        );
      s.box(1.05, -0.28, 0.6, 0.2, 0.26)
        .box(1.1, 0.2, 0.4, 0.26, 0.2)
        .box(-1.2, -0.45, 0.2, 0.2, 0.52)
        .grove(0.6, 1.3, -0.12, 0.05, 7)
        .grove(-1.4, -0.95, 0.35, 0.6, 6)
        .grove(-0.9, 0.9, 1.3, 1.55, 9, 0.8)
        .grove(-1.2, -0.6, -0.4, -0.1, 7);
    },
  ],
  [
    'Trinity College Dublin',
    (s) => {
      s.hall(0.05, 0.98, 2.0, 0.3, 0.42, 0.12, 0)
        .box(0.05, 1.02, 0.42, 0.4, 0.46)
        .gable(0.05, 1.04, 0.42, 0.42, 0.13, { y: 0.46, r: Math.PI / 2 })
        .box(-0.95, 0.98, 0.28, 0.38, 0.52)
        .box(1.05, 0.98, 0.28, 0.38, 0.52);
      s.hall(1.05, 0.42, 0.8, 0.28, 0.4, 0.12, Math.PI / 2).hall(-0.95, 0.42, 0.8, 0.28, 0.4, 0.12, Math.PI / 2);
      s.box(0.82, 0.05, 0.62, 0.36, 0.42)
        .gable(0.82, 0.05, 0.64, 0.38, 0.13, { y: 0.42 })
        .box(-0.72, 0.05, 0.62, 0.36, 0.42)
        .gable(-0.72, 0.05, 0.64, 0.38, 0.13, { y: 0.42 });
      for (let i = 0; i < 4; i++)
        s.cyl(0.47, -0.08 + i * 0.09, 0.02, 0.38, { k: 1, n: 8 }).cyl(-0.37, -0.08 + i * 0.09, 0.02, 0.38, {
          k: 1,
          n: 8,
        });
      s.box(0.05, -0.42, 0.22, 0.22, 0.34)
        .cyl(0.05, -0.42, 0.1, 0.24, { y: 0.34, k: 2, n: 12 })
        .dome(0.05, -0.42, 0.11, { y: 0.58, k: 1 })
        .cyl(0.05, -0.42, 0.01, 0.14, { y: 0.69, k: 1, n: 5 });
      s.hall(1.02, -0.62, 1.0, 0.3, 0.5, 0.1, Math.PI / 2)
        .hall(-0.98, -0.5, 0.5, 0.26, 0.38, 0.2, Math.PI / 2)
        .hall(0.05, -1.12, 1.4, 0.22, 0.36, 0.14);
      s.flat(
        [
          [-0.65, -0.9],
          [-0.1, -0.9],
          [-0.1, -0.2],
          [-0.65, -0.2],
        ],
        5,
      ).flat(
        [
          [0.2, -0.9],
          [0.75, -0.9],
          [0.75, -0.2],
          [0.2, -0.2],
        ],
        5,
      );
      s.grove(-0.6, -0.2, -0.88, -0.65, 5)
        .grove(0.3, 0.7, -0.88, -0.65, 5)
        .grove(-0.9, 0.9, 1.25, 1.5, 11, 0.8)
        .grove(-1.5, -1.2, -0.4, 0.8, 9)
        .grove(-0.8, 1.0, -1.5, -1.35, 8);
    },
  ],
  [
    'University of Miami',
    (s) => {
      s.flat(
        [
          [-1.6, 0.3],
          [-1.1, 0.95],
          [-0.4, 1.05],
          [0.3, 1.0],
          [1.15, 1.2],
          [0.5, 1.6],
          [-0.5, 1.6],
          [-1.2, 1.2],
        ],
        3,
        true,
      );
      const ring = (cx, cz, rx, rz, a0, a1, n) => {
        for (let i = 0; i < n; i++) {
          const a = a0 + ((a1 - a0) * i) / (n - 1),
            x = cx + Math.cos(a) * rx,
            z = cz + Math.sin(a) * rz,
            h = 0.3 + ((i * 7) % 3) * 0.07;
          s.box(x, z, 0.27, 0.25, h, { y: 0.07, r: -a + (i % 2) * 0.3 })
            .box(x, z, 0.2, 0.18, 0.012, { y: 0.075 + h, r: -a + (i % 2) * 0.3, k: 5 })
            .cyl(x, z, 0.03, 0.07, { k: 1, n: 6 });
        }
      };
      ring(-0.5, 0.22, 0.72, 0.52, 0.1, Math.PI * 2 - 0.3, 14);
      ring(0.78, -0.28, 0.42, 0.7, -2.5, 1.15, 10);
      s.box(-0.35, -0.85, 0.5, 0.75, 0.24, { r: 0.25 })
        .box(0.18, -0.98, 0.42, 0.7, 0.24, { r: 0.25 })
        .box(-0.45, 0.2, 0.36, 0.2, 0.12, { r: 0.2, k: 2 })
        .box(1.32, 0.72, 0.2, 0.62, 0.16, { r: 0.3 });
      s.grove(0.35, 1.15, 0.5, 0.98, 18)
        .grove(-1.6, -1.0, -0.9, -0.3, 15)
        .grove(-0.8, -0.2, 0.05, 0.4, 5, 0.6)
        .grove(0.6, 0.95, -0.7, 0.2, 7, 0.7);
    },
  ],
  [
    'University of Bristol',
    (s) => {
      const f = [
        [-1.15, -0.05],
        [-0.35, -0.72],
        [0.95, -0.3],
        [0.62, 0.62],
      ];
      s.shape(f, 0.14)
        .shape(
          f.map(([x, z]) => [x * 1.05, z * 1.05]),
          0.5,
          { y: 0.14, k: 2 },
        )
        .shape(
          f.map(([x, z]) => [x * 1.08, z * 1.08]),
          0.05,
          { y: 0.64, k: 1 },
        );
      s.shape(
        [
          [-0.75, -0.08],
          [-0.25, -0.5],
          [0.6, -0.24],
          [0.42, 0.24],
        ],
        0.12,
        { y: 0.69, k: 1 },
      );
      for (let i = 0; i < 5; i++)
        s.box(-0.35 + i * 0.17, -0.18 + i * 0.03, 0.05, 0.34, 0.06, { y: 0.81, r: 0.5, k: 1 });
      for (let i = 0; i < 15; i++) {
        const t = i / 14;
        s.box(-1.2 + 1.86 * t, -0.03 + 0.7 * t, 0.018, 0.05, 0.5, { y: 0.14, r: -0.36, k: 1 });
      }
      s.shape(
        [
          [0.05, 0.62],
          [0.5, 0.8],
          [0.4, 1.0],
          [-0.05, 0.82],
        ],
        0.02,
        { y: 0.16, k: 1 },
      );
      s.box(-0.9, -1.05, 0.5, 0.24, 0.34)
        .box(-0.25, -1.3, 0.5, 0.2, 0.32)
        .box(0.4, -1.12, 0.24, 0.24, 0.56)
        .box(0.72, -1.05, 0.24, 0.24, 0.48)
        .hall(1.2, -0.75, 0.4, 0.26, 0.2, 0.12);
      s.grove(-1.2, -0.55, 0.6, 1.25, 20, 0.9).grove(0.75, 1.3, 0.6, 1.05, 10, 0.8);
    },
  ],
  [
    'University of Texas at Dallas',
    (s) => {
      s.box(0, 0.95, 0.24, 0.6, 0.02, { k: 3 })
        .box(0, 0.2, 0.24, 0.66, 0.02, { k: 3 })
        .box(0, -0.5, 0.24, 0.5, 0.02, { k: 3 })
        .flat(
          [
            [-0.6, 1.4],
            [0.6, 1.4],
            [0.6, -0.95],
            [-0.6, -0.95],
          ],
          5,
        );
      for (let i = 0; i < 11; i++)
        for (const x of [-0.46, -0.27, 0.27, 0.46])
          s.put(new THREE.ConeGeometry(0.075, 0.27, 7), 4, x, 0.14, 1.28 - i * 0.2, i, 0);
      s.box(0.98, 0.18, 0.56, 0.6, 0.72, { k: 1 })
        .box(0.94, 0.485, 0.3, 0.012, 0.48, { y: 0.18, k: 2 })
        .box(1.3, -0.2, 0.4, 0.5, 0.62)
        .box(0.95, -0.55, 0.4, 0.5, 0.42);
      s.box(-1.0, 0.5, 0.5, 0.9, 0.3)
        .box(-1.0, 0.5, 0.56, 0.96, 0.025, { y: 0.3, k: 1 })
        .box(-1.0, -0.42, 0.6, 0.6, 0.26)
        .box(-0.66, 0.35, 0.05, 1.3, 0.02, { y: 0.16, k: 1 })
        .gable(-1.0, -0.42, 0.66, 0.66, 0.1, { y: 0.26 });
      s.box(-0.5, -1.25, 0.8, 0.26, 0.32)
        .box(0.5, -1.25, 0.8, 0.26, 0.32)
        .box(0, -1.0, 1.1, 0.12, 0.02, { y: 0.2, k: 2 })
        .cyl(-1.0, -1.05, 0.05, 0.95, { top: 0.012, k: 1, n: 4 });
      s.grove(0.7, 1.3, 0.7, 1.1, 8);
    },
  ],
];

/* one shader draws every surface: windows, scan lines, the rise from the projector and the glitch between campuses */
const uniforms = {
  time: { value: 0 },
  rise: { value: 0 },
  lights: { value: 1 },
  glitch: { value: 0 },
  power: { value: 1 },
};
const vertexShader = `
  attribute float kind; varying float vKind; varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float time, glitch;
  void main(){ vKind = kind; vP = position; vN = normalize(normalMatrix * normal);
    vec3 p = position; float band = floor(p.y * 14. + time * 30.);
    p.x += (fract(sin(band * 91.7) * 4375.5) - .5) * glitch * .55;
    vec4 mv = modelViewMatrix * vec4(p, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const face = new THREE.ShaderMaterial({
  uniforms,
  vertexShader,
  transparent: true,
  fragmentShader: `
  varying float vKind; varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float time, rise, lights, glitch, power;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.5); }
  void main(){
    if (vP.y > rise * 2.3) discard;
    vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); float up = abs(n.y);
    float rim = pow(1. - abs(dot(normalize(vN), vV)), 2.);
    float shade = .5 + .5 * max(0., dot(n, normalize(vec3(-.4, .75, .55))));
    vec3 col = vec3(.018, .095, .27) * shade; float k = floor(vKind + .5);
    if (k == 2.) col = vec3(.03, .17, .42) * shade;
    if (k == 3.) col = vec3(.02, .16, .4) + vec3(.05, .25, .5) * smoothstep(.75, 1., sin(vP.x * 40. + sin(vP.z * 30. + time * 1.5) * 2.));
    if (k == 4.) col = vec3(.03, .3, .42) * (.35 + shade * 1.1);
    if (k == 5.) col = vec3(.016, .11, .22);
    if (up < .5 && (k == 0. || k == 2.)) {
      vec2 t = normalize(vec2(-n.z, n.x) + 1e-5); float gx = k == 2. ? .05 : .068, gy = k == 2. ? .066 : .092;
      vec2 g = vec2(dot(vP.xz, t) / gx, vP.y / gy), c = floor(g), f = fract(g), w = fwidth(g);
      vec2 a = smoothstep(vec2(.2), vec2(.2) + w, f) * (1. - smoothstep(vec2(.8) - w, vec2(.8), f));
      float keep = 1. - smoothstep(.45, .95, max(w.x, w.y));
      float litUp = step(k == 2. ? .3 : .46, h(c + floor(n.xz * 3.)));
      vec3 win = mix(vec3(.01, .05, .15), mix(vec3(.55, .9, 1.25), vec3(1.25, 1.1, .8), step(.7, h(c * 1.7))), litUp * lights);
      col = mix(col, win, a.x * a.y * mix(.35, 1., keep));
    }
    col += vec3(.06, .3, .75) * rim * .55;
    col *= .86 + .14 * sin(vP.y * 210. - time * 5.);
    col += vec3(.2, .7, 1.2) * smoothstep(.09, 0., rise * 2.3 - vP.y) * step(rise, .99);
    gl_FragColor = vec4(pow(max(col, 0.), vec3(1.9)) * 1.9 * power * (1. - glitch * .35), .95 * min(1., power));
    #include <colorspace_fragment>
  }`,
});
const line = new THREE.ShaderMaterial({
  uniforms,
  vertexShader: vertexShader
    .replace('attribute float kind;', '')
    .replace('vKind = kind;', 'vKind = 0.;')
    .replace('normalize(normalMatrix * normal)', 'vec3(0., 1., 0.)'),
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  fragmentShader: `
  varying vec3 vP; uniform float rise, power, lights; void main(){ if (vP.y > rise * 2.3) discard; gl_FragColor = vec4(vec3(.03, .26, 1.15) * power * (.62 + .2 * lights), 1.);
    #include <colorspace_fragment>
  }`,
});

export function makeHologram() {
  const group = new THREE.Group(),
    cache = new Map();
  let now = null;
  const build = (i) => {
    if (cache.has(i)) return cache.get(i);
    const s = new Site();
    s.rand = 7 + i * 131;
    s.put(new THREE.CylinderGeometry(R, R, 0.014, 72), 5, 0, -0.008, 0, 0, 40);
    CAMPUSES[i][1](s);
    const g = new THREE.Group();
    g.add(new THREE.Mesh(mergeGeometries(s.solid), face));
    const n = s.lines.reduce((a, l) => a + l.length, 0),
      arr = new Float32Array(n);
    let o = 0;
    for (const l of s.lines) {
      arr.set(l, o);
      o += l.length;
    }
    const e = new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(arr, 3)),
      line,
    );
    e.renderOrder = 1; // always over the surfaces, whichever is nearer
    g.add(e);
    cache.set(i, g);
    return g;
  };
  return {
    group,
    uniforms,
    index: 0,
    build,
    shape: (i) => build(i).children[0].geometry,
    show(i) {
      if (now) group.remove(now);
      this.index = i;
      now = build(i);
      group.add(now);
      return CAMPUSES[i][0];
    },
  };
}
