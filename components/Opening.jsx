'use client';
import { useEffect, useRef, useState } from 'react';
import { Mark } from './Logo';
import { icons } from './ValueIcon';

const DRAW = 2150; // ms the drawing plays for, counted from first paint (matches the CSS timings)
const IMPACT = 1110; // ms from the icons setting off to them all meeting at the logo (74% of o-chip)
const LEAVE = 1000; // ms from the menu bar lifting to the overlay being removed
const FONT_WAIT = 2500; // ms before giving up on slow fonts
const SKIP = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

// Set once the opening has played, or once the visitor has landed on another page, so moving
// around the site never triggers it.
let played = false;
export const skipOpening = () => { played = true; };

// The phases, in order. The stylesheet also reads them (as data-phase) to place the real menu bar.
// draw:   guide lines map out the logo, it fills in and the lines clear
// hit:    icons fly in from every side and rush the logo
// slide:  they collide with it and sink into it; the knock sends the logo left, and once the icons are gone
//         the name appears beside it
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

// Study icons that collide with the logo. `x`/`y` is the spot on the logo each one sinks into, in tenths of its width
// from the centre, `fx`/`fy` the direction it flies in from, `c` marks the ones that land on the orange C.
const university = ['M4 18L24 6l20 12z', 'M9 18v18M19 18v18M29 18v18M39 18v18', 'M4 42h40M7 36h34'];
const book = ['M24 12c-5-4-11-5-19-5v30c8 0 14 1 19 5 5-4 11-5 19-5V7c-8 0-14 1-19 5z', 'M24 12v30'];
const chips = [
  { d: icons.cap, x: -4.4, y: -0.9, fx: -1, fy: -0.75, r: -60 },
  { d: icons.sheet, x: -4.2, y: 1.3, fx: -1.05, fy: 0.2, r: 50 },
  { d: icons['Skillsphere program'], x: -2.6, y: 0.6, fx: -0.75, fy: 0.95, r: -80 },
  { d: university, x: -0.7, y: -1.2, fx: -0.35, fy: -1.05, r: 40 },
  { d: icons['Real experience'], x: 0.2, y: 2.5, fx: -0.1, fy: 1.1, r: -50 },
  { d: book, x: 3.6, y: 1.8, fx: 0.95, fy: 0.85, r: 70 },
  { d: icons.pen, x: 2.8, y: -2.3, fx: 0.4, fy: -1, r: -45, c: true },
  { d: icons['Apply with Confidence'], x: 1.1, y: -1.2, fx: 1.05, fy: -0.7, r: 80, c: true },
  { d: icons['Intern, learn and grow'], x: 1, y: 0.7, fx: 0.45, fy: 1.05, r: 55, c: true },
  { d: icons['Purpose over prestige'], x: 2.2, y: 1.7, fx: 1.1, fy: 0.1, r: -70, c: true },
];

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

      next('hit');
      await sleep(IMPACT);
      if (!live.current) return;

      // The knock: the logo is squeezed, gives a little, then is thrown left until logo and name are centred as a pair.
      const box = mark.current.getBoundingClientRect();
      const gap = box.width * 0.12;
      const left = (root.current.clientWidth - box.width - gap - word.current.offsetWidth) / 2;
      const x = left - box.left;
      Object.assign(word.current.style, { left: `${left + box.width + gap}px`, top: `${box.top + (box.height - word.current.offsetHeight) / 2}px` });
      next('slide');
      size.current.animate([
        { transform: 'scale(1)' }, { transform: 'scale(.84)', offset: 0.14 }, { transform: 'scale(1.07)', offset: 0.45 },
        { transform: 'scale(.985)', offset: 0.72 }, { transform: 'scale(1)' },
      ], { duration: 560, easing: 'ease-out' });
      await glide(mark.current, [
        { transform: 'translateX(0)', easing: 'ease-out' },
        { transform: `translateX(${box.width * 0.035}px)`, offset: 0.1, easing: EASE },
        { transform: `translateX(${x}px)` },
      ], 1000, 'linear');
      await sleep(300);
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
        <div className="o-size" ref={size}>
          <svg className="o-guides" viewBox="0 0 1538 886">
            {[...guides, ...curves].map((g, i) => <path key={i} className={g.c ? 'c' : ''} d={g.d} pathLength="1" style={{ '--i': i }} />)}
          </svg>
          <Mark />
        </div>
        <i className="o-ring" />
        {chips.map((c, i) => (
          <span key={i} className={`o-chip ${c.c ? 'c' : ''}`}
            style={{ '--i': i, '--x': c.x, '--y': c.y, '--fx': c.fx, '--fy': c.fy, '--r': `${c.r}deg` }}>
            <svg viewBox="0 0 48 48">{c.d.map((p) => <path key={p} d={p} />)}</svg>
          </span>
        ))}
      </div>
      <div className="o-word" ref={word}>
        {name.map((l, i) => <span key={i} className={i > 2 ? 'con' : ''} style={{ '--i': i }}>{l}</span>)}
      </div>
    </div>
  );
}
