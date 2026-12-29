// The still parts of the room were path traced once, from the camera's own position. This draws that light back onto
// simple shapes, so a small camera move has real depth. The lamp is kept apart from every other light, so it can flicker
// and moving things can cast real shadows into it.
import * as THREE from 'three';
import { WALL, DESK, PLACE, STAND_TOP } from './layout.js';
export const decode = 'vec3 dec(vec3 c){ return c * c * c * 5.; }';
// the wall goes quiet behind the headline, the way a room does away from the lamp
export const hush =
  'float quiet(){ vec2 at = gl_FragCoord.xy / words.zw; return words.y > .5 ? max(smoothstep(.57, .72, at.y) * .45, smoothstep(.36, .24, at.y) * .8) : smoothstep(.52, .33, at.x) * .4; }';
export const tail =
  '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\ngl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255. * 1.6;\n';

export async function loadPicture(url, linear = true) {
  const t = await new THREE.TextureLoader().loadAsync(url);
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = !linear;
  t.minFilter = linear ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter;
  return t;
}

function shapes() {
  const wx = 6.45,
    wy = 4.55,
    ww = 3.3 / 2,
    wh = 4.3 / 2,
    back = -6,
    g = [];
  const quad = (a, b, c, d) => {
    const q = new THREE.BufferGeometry();
    q.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, a, c, d].flat(), 3));
    g.push(q);
  };
  const rect = (x0, x1, y0, y1, z) => quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
  const L = wx - ww,
    R = wx + ww,
    B = wy - wh,
    T = wy + wh;
  rect(-40, L, -8, 40, WALL);
  rect(R, 40, -8, 40, WALL);
  rect(L, R, -8, B, WALL);
  rect(L, R, T, 40, WALL);
  rect(L - 4, R + 4, B - 4, T + 4, back);
  quad([L, B, WALL], [R, B, WALL], [R, B, back], [L, B, back]);
  quad([L, B, WALL], [L, T, WALL], [L, T, back], [L, B, back]);
  quad([R, B, WALL], [R, T, WALL], [R, T, back], [R, B, back]);
  const flat = (x0, x1, z0, z1, y) => quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]);
  flat(-40, 40, WALL, 24, -8);
  flat(DESK.x0, DESK.x1, WALL, DESK.z1, 0);
  rect(DESK.x0, DESK.x1, -1.2, 0, DESK.z1);
  quad([DESK.x0, -1.2, WALL], [DESK.x0, -1.2, DESK.z1], [DESK.x0, 0, DESK.z1], [DESK.x0, 0, WALL]);
  flat(-14.6, -7.1, WALL, WALL + 1.55, -2.55);
  rect(-14.6, -7.1, -8, -2.55, WALL + 1.55);
  quad([-7.1, -8, WALL], [-7.1, -8, WALL + 1.55], [-7.1, -2.55, WALL + 1.55], [-7.1, -2.55, WALL]);
  const c = new THREE.CylinderGeometry(1.86, 1.86, STAND_TOP, 48)
    .toNonIndexed()
    .translate(PLACE.campus[0], STAND_TOP / 2, PLACE.campus[1]);
  c.deleteAttribute('uv');
  c.deleteAttribute('normal');
  g.push(c);
  const n = g.reduce((a, q) => a + q.attributes.position.array.length, 0),
    arr = new Float32Array(n);
  let o = 0;
  for (const q of g) {
    arr.set(q.attributes.position.array, o);
    o += q.attributes.position.array.length;
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(arr, 3));
}

export function makePlate(spot) {
  const v3 = () => ({ value: new THREE.Vector3() });
  const uniforms = {
    lampMap: { value: null },
    restMap: { value: null },
    shadowMap: { value: null },
    shadowMat: { value: spot.shadow.matrix },
    eye: v3(),
    right: v3(),
    up: v3(),
    ahead: v3(),
    rect: { value: new THREE.Vector4() },
    lampAt: { value: spot.position },
    lampK: { value: 0 },
    blueK: { value: 0 },
    screenK: { value: 0 },
    dim: { value: 0 },
    time: { value: 0 },
    hasShadow: { value: 0 },
    words: { value: new THREE.Vector4() },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader:
      'varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `
    precision highp sampler2DShadow;
    varying vec3 vW; uniform sampler2D lampMap, restMap; uniform sampler2DShadow shadowMap; uniform mat4 shadowMat; uniform vec3 eye, right, up, ahead, lampAt; uniform vec4 rect; uniform float lampK, blueK, screenK, dim, time, hasShadow; uniform vec4 words;
    ${decode} ${hush}
    float shade(vec3 w){
      vec3 toLamp = lampAt - w; vec4 s = shadowMat * vec4(w + normalize(toLamp) * .05, 1.); if (s.w <= 0.) return 1.; s.xyz /= s.w;
      if (s.x < .01 || s.x > .99 || s.y < .01 || s.y > .99 || s.z > 1.) return 1.;
      float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.283, sum = 0.;
      for (int i = 0; i < 10; i++) { float r = sqrt((float(i) + .5) / 10.) * .0085, a = float(i) * 2.39996 + spin; sum += texture(shadowMap, vec3(s.xy + vec2(cos(a), sin(a)) * r, s.z)); }
      return mix(.2, 1., sum / 10.); }
    void main(){
      vec3 d = vW - eye; vec2 t = vec2(dot(d, right), dot(d, up)) / dot(d, ahead), uv = clamp((t - rect.xy) / (rect.zw - rect.xy), .001, .999);
      vec3 lamp = dec(texture2D(lampMap, uv).rgb), rest = dec(texture2D(restMap, uv).rgb);
      vec3 body = (lamp + rest) / (dot(lamp + rest, vec3(.33)) + .06);
      vec3 col = lamp * lampK * (hasShadow > .5 ? shade(vW) : 1.) + rest;
      vec3 q = vW - vec3(${PLACE.campus[0].toFixed(2)}, 1., ${PLACE.campus[1].toFixed(2)}); col += body * vec3(.10, .34, 1.15) * blueK * .16 / (1. + dot(q, q) * .22);
      q = vW - vec3(.95, .7, .7); col += body * vec3(.62, .72, .9) * screenK * .035 / (1. + dot(q, q) * 1.3);
      col *= 1. - quiet() * words.x;
      gl_FragColor = vec4(col * (1. - dim * .6), 1.); ${tail}
    }`,
  });
  const mesh = new THREE.Mesh(shapes(), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 0;
  return {
    mesh,
    uniforms,
    view(cam, a, b) {
      uniforms.eye.value.fromArray(cam.pos);
      uniforms.right.value.fromArray(cam.R);
      uniforms.up.value.fromArray(cam.U);
      uniforms.ahead.value.fromArray(cam.F);
      uniforms.rect.value.fromArray(cam.rect);
      uniforms.lampMap.value = a;
      uniforms.restMap.value = b;
    },
  };
}

/** A campus: one path-traced picture standing at the model's place. `show` sweeps it in from the ground, `tear` breaks it up. */
export function makeCampusPicture() {
  const uniforms = {
    map: { value: null },
    show: { value: 0 },
    tear: { value: 0 },
    light: { value: 1 },
    lampK: { value: 1 },
    time: { value: 0 },
    dim: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader:
      'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `
    varying vec2 vUv; uniform sampler2D map; uniform float show, tear, light, lampK, time, dim; ${decode}
    void main(){ vec2 uv = vUv; float band = floor(uv.y * 46. + time * 30.); uv.x += (fract(sin(band * 91.7) * 4375.5) - .5) * tear * .16;
      vec4 c = texture2D(map, clamp(uv, .002, .998)); float line = show * 1.15 - vUv.y, a = c.a * smoothstep(0., .06, line);
      vec3 col = dec(c.rgb) * light * (.1 + .9 * lampK) + vec3(.1, .45, 1.5) * smoothstep(.12, .0, line) * step(show, .995) * 1.5; col = mix(col, vec3(.04, .22, .9) * (dot(col, vec3(.5)) + .15), tear);
      gl_FragColor = vec4(col * (1. - dim * .6), 1.); ${tail} gl_FragColor.a = 1.; gl_FragColor *= a * (1. - tear * .45); }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
  mesh.renderOrder = 2;
  mesh.frustumCulled = false;
  return {
    mesh,
    uniforms,
    view(cam) {
      const [x0, y0, x1, y1] = cam.campus.rect,
        z = cam.campus.depth,
        F = new THREE.Vector3(...cam.F),
        R = new THREE.Vector3(...cam.R),
        U = new THREE.Vector3(...cam.U);
      mesh.scale.set((x1 - x0) * z, (y1 - y0) * z, 1);
      mesh.position
        .set(...cam.pos)
        .addScaledVector(F, z)
        .addScaledVector(R, ((x0 + x1) / 2) * z)
        .addScaledVector(U, ((y0 + y1) / 2) * z);
      mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(R, U, F.clone().negate()));
    },
  };
}

/** The university's own logo on a small floating sign above its campus. In true colours at rest; blue and torn while the campus changes. */
export function makeSign() {
  const uniforms = {
    map: { value: null },
    size: { value: new THREE.Vector2(1, 1) },
    show: { value: 0 },
    blue: { value: 0 },
    tear: { value: 0 },
    lampK: { value: 1 },
    time: { value: 0 },
    dim: { value: 0 },
  };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader:
        'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `
    varying vec2 vUv; uniform sampler2D map; uniform vec2 size; uniform float show, blue, tear, lampK, time, dim;
    void main(){ vec2 full = size + .24, p = (vUv - .5) * full; float band = floor(p.y * 26. + time * 28.); p.x += (fract(sin(band * 91.7) * 4375.5) - .5) * tear * .3;
      vec2 q = abs(p) - size * .5 + .055; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .055, aa = fwidth(d) + .0005, card = 1. - smoothstep(-aa, aa, d);
      vec3 ink = texture2D(map, clamp(p / size + .5, .002, .998)).rgb; float lum = smoothstep(.06, .5, distance(ink, texture2D(map, vec2(.012)).rgb)), scan = .82 + .18 * sin(p.y * 190. - time * 7.);
      vec3 holo = mix(vec3(.02, .13, .42), vec3(.62, .92, 1.), lum) * scan, col = mix(ink * (.2 + .5 * lampK), holo, blue);
      float rim = smoothstep(.02, .0, abs(d + .008)), glow = exp(-max(d, 0.) * 26.) * (1. - card); col = mix(col, mix(vec3(.83, .73, .55), vec3(.6, .92, 1.), blue), rim * .75);
      float sweep = smoothstep(0., .08, show * 1.1 - vUv.y), a = card * mix(1., .72, blue) * sweep; gl_FragColor = vec4(col * a + mix(vec3(.5, .38, .22) * .1, vec3(.12, .45, 1.) * .4, blue) * glow * sweep, a) * (1. - dim * .6); }`,
    }),
  );
  mesh.renderOrder = 3;
  mesh.frustumCulled = false;
  return {
    mesh,
    uniforms,
    set(map, big) {
      uniforms.map.value = map;
      mesh.visible = !!map;
      if (!map) return;
      const r = map.image.width / map.image.height,
        h = Math.sqrt(0.78 / r) * big,
        w = h * r;
      uniforms.size.value.set(w, h);
      mesh.scale.set(w + 0.24, h + 0.24, 1);
      mesh.userData.h = h;
    },
  };
}

/** The soft darkness where something stands on the desk. */
export function contact(w, d, x, y, z, r, k = 0.62, soft = 0.2) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w + soft * 5, d + soft * 5).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: { k: { value: k } },
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.ZeroFactor,
      blendDst: THREE.SrcColorFactor,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
      vertexShader:
        'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 vP; uniform float k; void main(){ float d = length(max(abs(vP.xz) - vec2(${(w / 2).toFixed(3)}, ${(d / 2).toFixed(3)}), 0.)) / ${soft.toFixed(3)}; gl_FragColor = vec4(vec3(1. - k * exp(-d * d * 1.4)), 1.); }`,
    }),
  );
  m.position.set(x, y, z);
  m.rotation.y = r;
  m.renderOrder = 1;
  return m;
}

/** Light from the real room for the few things that move. */
export async function roomLight(renderer, url) {
  const i = await new THREE.ImageLoader().loadAsync(url),
    c = document.createElement('canvas'),
    w = (c.width = i.width),
    h = (c.height = i.height),
    x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(i, 0, 0);
  const px = x.getImageData(0, 0, w, h).data,
    out = new Float32Array(w * h * 4);
  for (let r = 0; r < h; r++)
    for (let q = 0; q < w; q++) {
      const a = (r * w + q) * 4,
        b = ((h - 1 - r) * w + q) * 4;
      for (let k = 0; k < 3; k++) out[b + k] = Math.min(6, (px[a + k] / 255) ** 3 * 5);
      out[b + 3] = 1;
    }
  const t = new THREE.DataTexture(out, w, h, THREE.RGBAFormat, THREE.FloatType);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.needsUpdate = true;
  const pm = new THREE.PMREMGenerator(renderer),
    e = pm.fromEquirectangular(t).texture;
  t.dispose();
  pm.dispose();
  return e;
}
