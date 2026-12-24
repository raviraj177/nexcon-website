'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import Logo from './Logo';
import { ease, easeInOut, Lines } from './motion';
import Opening, { useOpening } from './Opening';

const pts = [
  { x: 60, y: 400, t: 'Discover' },
  { x: 150, y: 320, t: 'Experience' },
  { x: 250, y: 250, t: 'Build' },
  { x: 340, y: 84, t: 'Apply', end: true },
];

export default function Hero() {
  const { first, phase, finish } = useOpening();
  const logo = useRef(null);
  // Everything waits in its starting position until the opening hands over.
  const on = phase !== 'hold';
  const play = (to) => (on ? to : undefined);
  // On the first visit the text starts a beat later, once the mark has flown clear of it.
  const beat = first ? 0.45 : 0;
  const up = (d) => ({ initial: { opacity: 0, y: 24 }, animate: play({ opacity: 1, y: 0 }), transition: { delay: d, duration: 1.2, ease } });
  return (
    <section className="hero">
      <Opening phase={phase} target={logo} onDone={finish} />
      <div className="wrap">
        <div>
          <Lines as="h1" onLoad play={on} delay={0.1 + beat} lines={['Find the', 'career that', <em key="e">fits you.</em>]} />
          <motion.p className="lede" {...up(0.7 + beat)}>
            Career guidance, mentorship and university strategy for students who want to choose with clarity, not pressure.
          </motion.p>
          <motion.div className="row" {...up(0.85 + beat)}>
            <Link href="/contact/" className="btn solid">Book a conversation <span className="arr">→</span></Link>
            <Link href="/services/" className="btn">See how it works</Link>
          </motion.div>
          <motion.div className="cue" {...up(1.1 + beat)}><i />Scroll</motion.div>
        </div>
        <div className="hero-side">
        {/* On the first visit the mark flies in from the opening, so only its name fades up. */}
        <motion.div ref={logo} className={`hero-logo ${phase === 'done' ? '' : 'waiting'}`} role="img" aria-label="NexCon. Explore. Experience. Empower." {...(first ? {} : up(0.3))}><Logo tagline /></motion.div>
        <motion.figure className="map" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={play({ clipPath: 'inset(0% 0 0 0)' })}
          transition={{ duration: 1.6, delay: 0.2, ease: easeInOut }}>
          <motion.svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"
            initial={{ scale: 1.15 }} animate={play({ scale: 1 })} transition={{ duration: 2.2, delay: 0.2, ease }}>
            <defs><radialGradient id="g" cx=".7" cy=".25" r=".8"><stop offset="0" stopColor="#2b3d66" /><stop offset="1" stopColor="#0e1a30" /></radialGradient></defs>
            <rect width="400" height="500" fill="url(#g)" />
            <path d="M0 100H400M0 200H400M0 300H400M0 400H400M100 0V500M200 0V500M300 0V500" stroke="rgba(245,241,234,.06)" />
            <motion.path d="M60 400 C 120 385, 80 335, 150 320 S 260 330, 250 250 S 170 170, 240 130 S 330 112, 340 84"
              fill="none" stroke="#d97a3c" strokeWidth="1.6"
              initial={{ pathLength: 0 }} animate={play({ pathLength: 1 })} transition={{ duration: 2.6, delay: 0.9, ease: easeInOut }} />
            {pts.map((p, i) => (
              <motion.g key={p.t} initial={{ opacity: 0 }} animate={play({ opacity: 1 })} transition={{ delay: 1.2 + i * 0.6, duration: 0.8 }}>
                <circle cx={p.x} cy={p.y} r={p.end ? 7 : 5} fill={p.end ? '#d97a3c' : '#f5f1ea'} />
                <text x={p.end ? p.x - 40 : p.x + 14} y={p.end ? p.y + 28 : p.y + 4}>{p.t}</text>
              </motion.g>
            ))}
          </motion.svg>
          <figcaption><span>Your path, mapped</span><span>Explore · Experience · Empower</span></figcaption>
        </motion.figure>
        </div>
      </div>
    </section>
  );
}
