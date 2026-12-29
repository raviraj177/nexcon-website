// The curtains. Their folds and light were path traced with the room (one picture per camera); here each hangs as a
// fine mesh that carries that picture while the night air from the window moves it.
import * as THREE from 'three';
import { WALL, CLOTH } from './layout.js';

const TOP = 7.32,
  DROP = 7.64; // hung just under the rod, down past the desk top
// where each hangs: x from the wall side to the window side
const CURTAINS = [
  [3.8, 4.8, 0.4],
  [9.87, 8.1, 2.1],
];

function sheets() {
  const pos = [],
    info = [],
    index = [],
    nx = 34,
    ny = 64,
    spare = 0.28; // room around the cloth, so a fold can move past where it was drawn
  for (const [wall, open, seed] of CURTAINS) {
    const start = pos.length / 3,
      way = Math.sign(open - wall);
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const u = i / nx,
          x = wall - spare * way + (open - wall + 2 * spare * way) * u;
        pos.push(x, TOP + 0.1 - (j / ny) * (DROP + 0.1), WALL + 0.42);
        info.push(Math.min(1, Math.max(0, (x - wall) / (open - wall))), seed);
      }
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const a = start + j * (nx + 1) + i;
        index.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2);
      }
  }
  return new THREE.BufferGeometry()
    .setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    .setAttribute('info', new THREE.Float32BufferAttribute(info, 2))
    .setIndex(index);
}

/** `room` holds the plate's uniforms (camera, lamp, words), so both always show the same moment. */
export function makeCloth(room, { decode, hush, tail, calm }) {
  const uniforms = {
    ...room,
    clothMap: { value: null },
    part: { value: new THREE.Vector4() },
    wind: { value: calm ? 0 : 1 },
  };
  const mesh = new THREE.Mesh(
    sheets(),
    new THREE.ShaderMaterial({
      uniforms,
      side: THREE.DoubleSide,
      depthWrite: false,
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `
    attribute vec2 info; uniform float time, wind; varying vec3 vRest, vW, vN;
    float hash(float n){ return fract(sin(n * 127.1) * 43758.5453); }
    float drift(float t){ float i = floor(t), f = fract(t); return mix(hash(i), hash(i + 1.), f * f * f * (f * (f * 6. - 15.) + 10.)); }
    // the air comes in waves: never the same strength twice, and it reaches the hem a moment after the top
    vec3 sway(vec2 p, float edge, float seed){
      float s = clamp((${TOP.toFixed(2)} - p.y) / ${DROP.toFixed(2)}, 0., 1.), hang = pow(s, 1.35), free = mix(.35, 1., edge * edge * (3. - 2. * edge));
      float t = time - s * 1.1 + seed * 7., gust = .28 + .72 * smoothstep(.22, .85, drift(t * .13 + seed * 5.) * .65 + drift(t * .31 + seed * 11.) * .35);
      float way = drift(t * .08 + 31. + seed) * 2. - 1., w = t + 1.6 * drift(t * .19 + 17.);
      float z = 1.05 * hang * (1.12 - .32 * s) * free * gust * (.68 + .32 * sin(w * .57 - s * 2.3 + p.x * .6));
      z += hang * (.35 + .65 * gust) * (.115 * sin(p.x * 3.1 + p.y * 1.1 + w * 1.15) + .060 * sin(p.x * 6.1 - p.y * 1.7 + w * 1.7 + 1.3) + .022 * sin(p.x * 11.7 + p.y * 2.9 - w * 2.4));
      z += pow(s, 6.) * .09 * sin(p.x * 7.3 + w * 2.1 + seed);
      float x = hang * free * (.20 * way * gust + .085 * sin(w * .52 + p.y * .8) + .035 * sin(w * 1.05 + p.x * 4.1 + p.y * 1.6));
      return vec3(x, z * z * .32, z) * wind; }
    void main(){
      float e = .04; vec3 d = sway(position.xy, info.x, info.y), dx = sway(position.xy + vec2(e, 0.), info.x, info.y) - d, dy = sway(position.xy + vec2(0., e), info.x, info.y) - d;
      vN = normalize(vec3(-dx.z / e, -dy.z / e, 1.)); vRest = position; vW = position + d; vW.z = max(vW.z, ${(WALL + 0.2).toFixed(2)});
      gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,
      fragmentShader: `
    varying vec3 vRest, vW, vN; uniform sampler2D clothMap; uniform vec3 eye, right, up, ahead, lampAt; uniform vec4 rect, part, words; uniform float lampK, blueK, dim;
    ${decode} ${hush}
    vec2 seen(vec3 w){ vec3 d = w - eye; vec2 t = vec2(dot(d, right), dot(d, up)) / dot(d, ahead), uv = (t - rect.xy) / (rect.zw - rect.xy); return (uv - part.xy) / (part.zw - part.xy); }
    // four pictures side by side: lamp light, other light, the cloth's outline, and whatever stands in front of it
    vec3 tile(vec2 uv, float n){ uv = clamp(uv, .003, .997); return texture2D(clothMap, vec2((uv.x + n) / 4., uv.y)).rgb; }
    void main(){
      vec2 uv = seen(vRest), now = seen(vW); if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) discard;
      float a = tile(uv, 2.).g * smoothstep(0., .05, vW.y); if (now.x > 0. && now.x < 1. && now.y > 0. && now.y < 1.) a *= tile(now, 3.).g; if (a < .004) discard;
      vec3 n = normalize(vec3(vN.xy * 1.5, vN.z)), l = normalize(lampAt - vW);
      float turn = clamp(max(dot(n, l), 0.) / max(l.z, .25), .35, 1.7), sky = clamp(dot(n, normalize(vec3(.45, .35, .8))) / .82, .5, 1.4);
      vec3 col = dec(tile(uv, 0.)) * lampK * turn + dec(tile(uv, 1.)) * sky; col += col * vec3(.1, .3, 1.) * blueK * .3;
      col *= 1. - quiet() * words.x;
      gl_FragColor = vec4(col * (1. - dim * .6), 1.); ${tail} gl_FragColor.a = 1.; gl_FragColor *= a; }`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  return {
    mesh,
    view(kind, map) {
      uniforms.clothMap.value = map;
      uniforms.part.value.fromArray(CLOTH[kind]);
      mesh.visible = !!map;
    },
  };
}
