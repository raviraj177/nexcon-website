'use client';
import { useEffect, useState } from 'react';

const HOLD = 3200; // ms the words and name play for, counted from first paint (matches the CSS timings)
const OPEN = 1350; // ms for the doors to clear the screen
const FONT_WAIT = 2500; // ms before giving up on slow fonts
const SKIP = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

// Set once the opening has played, so coming back to the home page doesn't replay it.
let played = false;

// 'hold': words and name play. 'go': the doors part and the hero enters. 'done': overlay gone.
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

// Words, then the name between two bars. On 'go' the bars grow and part like doors onto the page.
// The words run on CSS alone, so they start at first paint without waiting for the scripts.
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
    </div>
  );
}
