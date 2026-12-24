'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Mark } from './Logo';
import { easeInOut } from './motion';

const HOLD = 1500; // ms the mark and wave stay on screen, counted from first paint
const FLIGHT = 1.15; // s for the mark to travel to its place in the hero
const FONT_WAIT = 2500; // ms before giving up on slow fonts
const SKIP = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

// Set once the opening has played, so coming back to the home page doesn't replay it.
let played = false;

// 'hold': mark and wave on screen. 'go': mark flies home, the hero enters. 'done': overlay gone.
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

// A line that repeats every half of its width, so sliding it by 50% loops without a seam.
const wave = (cycles, amp, shift) => {
  let d = '';
  for (let x = 0; x <= 2400; x += 12) {
    const t = (x / 1200) * Math.PI * 2;
    const y = 100 + amp * Math.sin(t * cycles + shift) * (0.6 + 0.4 * Math.sin(t * 2 + shift));
    d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`;
  }
  return d;
};
const waves = [wave(5, 78, 0), wave(4, 58, 1.4), wave(3, 40, 2.6)];

export default function Opening({ phase, target, onDone }) {
  const mark = useRef(null);
  const [flight, setFlight] = useState(null);

  useEffect(() => {
    if (phase !== 'go') return;
    const to = target.current?.querySelector('.mark')?.getBoundingClientRect();
    const from = mark.current.getBoundingClientRect();
    if (!to?.width) return onDone();
    setFlight({ x: to.left - from.left, y: to.top - from.top, scale: to.width / from.width });
  }, [phase]);

  if (phase === 'done') return null;
  return (
    <div className="opening" data-phase={phase} aria-hidden="true">
      <div className="opening-wave">
        {waves.map((d, i) => (
          <svg key={i} viewBox="0 0 2400 200" preserveAspectRatio="none"><path d={d} /></svg>
        ))}
      </div>
      <motion.div ref={mark} className="opening-mark" animate={flight ?? undefined}
        transition={{ duration: FLIGHT, ease: easeInOut }} onAnimationComplete={() => flight && onDone()}>
        <Mark />
      </motion.div>
    </div>
  );
}
