'use client';
import { useEffect, useRef, useState } from 'react';
import { Mark } from './Logo';
import { icons } from './ValueIcon';

const DRAW = 2150; // ms the drawing plays for, counted from first paint (matches the CSS timings)
const FIRST = 520; // ms from the icons setting off to the first one striking the logo
const MELT = 130; // ms an icon takes to vanish into the logo once it strikes
const LEAVE = 1000; // ms from the menu bar lifting to the overlay being removed
const FONT_WAIT = 2500; // ms before giving up on slow fonts
const SKIP = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

// Set once the opening has played, or once the visitor has landed on another page, so moving
// around the site never triggers it.
let played = false;
export const skipOpening = () => { played = true; };

// The phases, in order. The stylesheet also reads them (as data-phase) to place the real menu bar.
// draw:   guide lines map out the logo, it fills in and the lines clear
// hit:    icons race in from beyond the right of the screen and strike one after another; each vanishes as it
//         strikes and shoves the logo further left
// slide:  the last one has struck; the logo settles and the name appears beside it
// bar:    logo and name shrink into the menu bar, which opens in the middle of the screen
// landed: the menu bar's own logo takes over
// go:     the bar rises to the top and the hero enters
// done:   overlay gone
export function useOpening() {
  const [first] = useState(() => !played);
  const [phase, setPhase] = useState(first ? 'draw' : 'done');
  const on = phase === 'go' || phase === 'done';

  useEffect(() => {
    if (!first) return;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || window.scrollY > 0) {
      setPhase('done');
      return;
    }
    const skip = () => setPhase((p) => (p === 'done' ? p : 'go'));
    SKIP.forEach((e) => window.addEventListener(e, skip, { passive: true }));
    return () => SKIP.forEach((e) => window.removeEventListener(e, skip));
  }, [first]);

  useEffect(() => {
    if (on) played = true;
    if (phase !== 'go') return;
    const t = setTimeout(() => setPhase('done'), LEAVE);
    return () => clearTimeout(t);
  }, [phase]);

  return { first, phase, on, setPhase };
}

// Study icons that race to the logo, straight in from the right edge of the screen and level with it. They come in
// bursts, each burst spread over the logo's height, and repeat the same few drawings. `c` marks the orange ones.
const university = ['M4 18L24 6l20 12z', 'M9 18v18M19 18v18M29 18v18M39 18v18', 'M4 42h40M7 36h34'];
const book = ['M24 12c-5-4-11-5-19-5v30c8 0 14 1 19 5 5-4 11-5 19-5V7c-8 0-14 1-19 5z', 'M24 12v30'];
const drawings = [
  icons.cap, icons.pen, university, icons['Apply with Confidence'], icons.sheet, icons['Purpose over prestige'],
  icons['Skillsphere program'], icons['Intern, learn and grow'], book, icons['Real experience'],
];
const BURSTS = 8;
const LANES = [-1.7, -0.57, 0.57, 1.7]; // heights the icons of a burst come in at, in tenths of the logo's width from its middle
const chips = Array.from({ length: BURSTS * LANES.length }, (_, i) => ({ d: drawings[i % drawings.length], c: i % 2 === 1 }));

const between = (a, b) => a + Math.random() * (b - a);
const shuffled = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

// Sends the icons off and returns when each one strikes (ms, in order). `shift` is how far left the logo ends up:
// the icons move along with it, so they set off that much further out to stay beyond the edge of the screen.
function race(els, rings, em, width, shift) {
  let at = FIRST;
  let lanes = [];
  return shuffled(els.map((el, i) => i)).map((i, n) => {
    if (n % LANES.length === 0) lanes = shuffled(LANES);
    if (n) at += n % LANES.length ? between(14, 30) : between(55, 85);
    const half = els[i].offsetWidth / 2;
    const lane = lanes[n % LANES.length];
    const y = (lane + between(-0.22, 0.22)) * em;
    const edge = (lane > 1 ? 4.1 : 4.6) * em; // the logo's right-hand edge, which draws in towards the bottom
    const out = width / 2 + shift + half * 1.5;
    const flight = between(400, 500);
    const turn = between(-70, 70);
    els[i].animate([
      { opacity: 1, transform: `translate(${out}px,${y}px) rotate(${turn}deg)` },
      { opacity: 1, transform: `translate(${edge + half * 0.9}px,${y}px) rotate(0deg)` },
    ], { duration: flight, delay: at - flight, easing: 'cubic-bezier(.35,.25,.8,.8)' });
    els[i].animate([
      { opacity: 1, transform: `translate(${edge + half * 0.9}px,${y}px) scale(1)` },
      { opacity: 0, transform: `translate(${edge}px,${y}px) scale(0)` },
    ], { duration: MELT, delay: at, easing: 'cubic-bezier(.2,.6,.4,1)' });
    rings[i].animate([
      { opacity: 0.5, transform: `translate(${edge}px,${y}px) scale(.25)` },
      { opacity: 0, transform: `translate(${edge}px,${y}px) scale(1)` },
    ], { duration: 420, delay: at, easing: 'cubic-bezier(.22,1,.36,1)' });
    return at;
  });
}

// The logo's answer to the strikes, worked out frame by frame so that shoves which overlap add up smoothly:
// every strike moves it an equal step left and gives it a small squeeze that springs back.
function shoves(strikes, x, length) {
  const moves = [];
  const squeezes = [];
  for (let t = 0; t <= length; t += 1000 / 60) {
    let gone = 0;
    let squeeze = 0;
    strikes.forEach((at) => {
      const s = (t - at) / 1000;
      if (s <= 0) return;
      gone += 1 - (1 + 11 * s) * Math.exp(-11 * s);
      squeeze += Math.exp(-9 * s) * Math.sin(20 * s);
    });
    moves.push({ transform: `translateX(${(x * gone) / strikes.length}px)` });
    squeezes.push({ transform: `scale(${1 - (0.6 * squeeze) / strikes.length},${1 - (0.25 * squeeze) / strikes.length})` });
  }
  moves.push({ transform: `translateX(${x}px)` });
  squeezes.push({ transform: 'scale(1)' });
  return { moves, squeezes };
}

// Guide lines on the logo's own grid (1538 x 886): its edges, its slopes and the circles its curves sit on.
const F = 4600; // far enough to run off any screen
const line = (x1, y1, x2, y2) => `M${x1} ${y1}L${x2} ${y2}`;
const circle = (x, y, r, a = 0) => {
  const p = (t) => `${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}`;
  return `M${p(a)}A${r} ${r} 0 0 1 ${p(a + Math.PI)}A${r} ${r} 0 0 1 ${p(a + Math.PI * 2)}`;
};
const guides = [
  line(11, -F, 11, F), line(178, F, 178, -F), line(577, -F, 577, F), line(740, -F, 740, F), line(1505, F, 1505, -F),
  line(F + 1538, 12, -F, 12), line(-F, 882, F + 1538, 882), line(F + 1538, 720, -F, 720),
  line(152 - 3857, 11 - 4480, 703 + 3857, 651 + 4480), line(178 + 4942, 387 + 3402, 178 - 4236, 387 - 2916),
  line(-F, 2718, F + 1538, -1272),
].map((d) => ({ d }));
const curves = [
  { d: circle(1267, 450, 447, -2) , c: true }, { d: circle(1290, 466, 308, 1), c: true }, { d: circle(1470, 76, 44, 0) },
  { d: circle(1250, -354, 1144, 0.3) }, { d: circle(1051, -131, 1016, 2.9) },
];

const name = [...'NexCon'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const glide = (el, frames, duration, easing) => el.animate(frames, { duration, easing, fill: 'forwards' }).finished;
const EASE = 'cubic-bezier(.22,1,.36,1)';

export default function Opening({ phase, setPhase }) {
  const root = useRef(null);
  const mark = useRef(null);
  const word = useRef(null);
  const size = useRef(null);
  const live = useRef(false);

  useEffect(() => {
    if (phase !== 'draw') return;
    live.current = true;
    const next = (p) => live.current && setPhase(p);

    const play = async () => {
      const painted = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? performance.now();
      await Promise.all([
        sleep(Math.max(0, DRAW - (performance.now() - painted))),
        Promise.race([document.fonts.ready, sleep(FONT_WAIT)]),
      ]);
      if (!live.current) return;

      // The logo ends up where logo and name are centred as a pair.
      const box = mark.current.getBoundingClientRect();
      const gap = box.width * 0.12;
      const left = (root.current.clientWidth - box.width - gap - word.current.offsetWidth) / 2;
      const x = left - box.left;
      Object.assign(word.current.style, { left: `${left + box.width + gap}px`, top: `${box.top + (box.height - word.current.offsetHeight) / 2}px` });

      next('hit');
      const strikes = race(
        [...mark.current.querySelectorAll('.o-chip')], [...mark.current.querySelectorAll('.o-ring')],
        box.width / 10, root.current.clientWidth, -x,
      );
      const last = strikes[strikes.length - 1];
      const { moves: steps, squeezes } = shoves(strikes, x, last + 900);
      size.current.animate(squeezes, last + 900);
      const settled = glide(mark.current, steps, last + 900, 'linear');
      await sleep(last);
      if (!live.current) return;
      next('slide');
      await settled;
      await sleep(350);
      if (!live.current) return;

      // Shrink onto the menu bar's own logo, which is waiting unseen in the middle of the screen.
      // The logo goes first and the name drops under it, so the two never cross.
      const logo = document.querySelector('.nav .logo');
      const to = (el, target, dx, path) => {
        const a = el.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        const s = b.width / a.width;
        const by = b.left - a.left;
        const mid = path && { transform: `translate(${dx + by * 0.3}px,${(b.top - a.top) * 0.9}px) scale(${1 + (s - 1) * 0.6})`, offset: 0.45 };
        return glide(el, [
          { transform: `translate(${dx}px,0) scale(1)` },
          ...(mid ? [mid] : []),
          { transform: `translate(${dx + by}px,${b.top - a.top}px) scale(${s})` },
        ], 700, path ? 'cubic-bezier(.4,0,.2,1)' : EASE);
      };
      const moves = [to(mark.current, logo.querySelector('.mark'), x), to(word.current, logo.querySelector('.logo-name'), 0, true)];
      root.current.style.background = 'none'; // and stays off, so the cover doesn't flash back over the bar
      next('bar');
      await Promise.all(moves);
      if (!live.current) return;
      next('landed');
      await sleep(80); // both logos sit on the same spot for a moment, so there is no gap between them
      if (!live.current) return;
      mark.current.style.visibility = word.current.style.visibility = 'hidden';
      await sleep(320);
      next('go');
    };
    play();
  }, []);

  // Skipping or finishing stops whatever is left of the sequence.
  useEffect(() => {
    if (phase === 'go' || phase === 'done') live.current = false;
  }, [phase]);
  useEffect(() => () => { live.current = false; }, []);

  if (phase === 'done') return null;
  return (
    <div ref={root} className="opening" data-phase={phase} aria-hidden="true">
      <div className="o-mark" ref={mark}>
        {chips.map((c, i) => (
          <span key={i} className={`o-chip ${c.c ? 'c' : ''}`}>
            <svg viewBox="0 0 48 48">{c.d.map((p) => <path key={p} d={p} />)}</svg>
          </span>
        ))}
        {chips.map((c, i) => <i key={i} className={`o-ring ${c.c ? 'c' : ''}`} />)}
        <div className="o-size" ref={size}>
          <svg className="o-guides" viewBox="0 0 1538 886">
            {[...guides, ...curves].map((g, i) => <path key={i} className={g.c ? 'c' : ''} d={g.d} pathLength="1" style={{ '--i': i }} />)}
          </svg>
          <Mark />
        </div>
      </div>
      <div className="o-word" ref={word}>
        {name.map((l, i) => <span key={i} className={i > 2 ? 'con' : ''} style={{ '--i': i }}>{l}</span>)}
      </div>
    </div>
  );
}
