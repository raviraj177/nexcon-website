'use client';
import { useEffect, useState } from 'react';
import { Mark } from './Logo';
import { icons } from './ValueIcon';

const HOLD = 5150; // ms the words, name and logo play for, counted from first paint (matches the CSS timings)
const OPEN = 1350; // ms for the doors to clear the screen
const FONT_WAIT = 2500; // ms before giving up on slow fonts
const SKIP = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

// Set once the opening has played, so coming back to the home page doesn't replay it.
let played = false;

// 'hold': words, name and logo play. 'go': the doors part and the hero enters. 'done': overlay gone.
export function useOpening() {
  const [first] = useState(() => !played);
  const [phase, setPhase] = useState(first ? 'hold' : 'done');

  useEffect(() => {
    if (!first) return;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || window.scrollY > 0) {
      played = true;
      setPhase('done');
      return;
    }
    let live = true;
    const go = () => {
      if (!live) return;
      live = false;
      played = true;
      setPhase('go');
    };
    const painted = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? performance.now();
    const left = Math.max(0, HOLD - (performance.now() - painted));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    Promise.all([wait(left), Promise.race([document.fonts.ready, wait(FONT_WAIT)])]).then(go);
    SKIP.forEach((e) => window.addEventListener(e, go, { passive: true }));
    return () => {
      live = false;
      SKIP.forEach((e) => window.removeEventListener(e, go));
    };
  }, [first]);

  return { first, phase, finish: () => setPhase('done') };
}

// The four steps roll over into what NexCon offers. `x` staggers the lines, `from` is the side they enter from.
const lines = [
  { a: 'Discover', b: 'Mentorship', x: 0.6, from: 1 },
  { a: 'Experience', b: 'Internships', x: 1.7, from: -1 },
  { a: 'Build', b: 'Counselling', x: 0, from: 1 },
  { a: 'Apply', b: 'Universities', x: 2.2, from: -1 },
];

// Study icons that collide and become the logo. `x`/`y` is the spot on the logo each one turns into (see the CSS),
// `fx`/`fy` the direction it flies in from, `c` marks the ones that become the orange C.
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

// Words, the name between two bars, then icons that collide into the logo. On 'go' the bars grow and part like doors onto the page.
// All of it runs on CSS alone, so they start at first paint without waiting for the scripts.
export default function Opening({ phase, onDone }) {
  useEffect(() => {
    if (phase !== 'go') return;
    const t = setTimeout(onDone, OPEN);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'done') return null;
  return (
    <div className="opening" data-phase={phase} aria-hidden="true">
      <div className="door" />
      <div className="opening-name">
        {[...'NexCon'].map((c, i) => <span key={i} style={{ '--i': i }}><b className={i > 2 ? 'con' : ''}>{c}</b></span>)}
      </div>
      <div className="door" />
      <div className="opening-words">
        {lines.map((l, i) => (
          <span key={l.a} style={{ '--i': i, '--x': `${l.x}em`, '--from': `${l.from * 105}%` }}>
            <b className="a">{l.a}</b><b className="b">{l.b}</b>
          </span>
        ))}
      </div>
      <div className="opening-logo">
        <i className="opening-ring" />
        <Mark />
        {chips.map((c, i) => (
          <span key={i} className={`opening-chip ${c.c ? 'c' : ''}`}
            style={{ '--i': i, '--x': c.x, '--y': c.y, '--fx': c.fx, '--fy': c.fy, '--r': `${c.r}deg` }}>
            <svg viewBox="0 0 48 48">{c.d.map((p) => <path key={p} d={p} />)}</svg>
          </span>
        ))}
        <div className="opening-logo-name"><span>Nex<b>Con</b></span></div>
      </div>
    </div>
  );
}
