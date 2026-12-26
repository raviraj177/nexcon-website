'use client';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Logo from './Logo';
import { ease, useCalm } from './motion';
import ValueIcon from './ValueIcon';

const view = { once: true, margin: '0px 0px -12% 0px' };

// A soft light that follows the pointer across a card.
function follow(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
}

// How it works: four boxes in a row, joined by a line that fills as you scroll.
export function HowSteps({ steps }) {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const fill = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 30 });
  return (
    <div className="hiw" ref={ref}>
      <div className="hiw-line" aria-hidden="true"><motion.i style={{ scaleX: calm ? 1 : fill }} /></div>
      <ol className="hiw-row">
        {steps.map(([t, x, icon], i) => (
          <motion.li key={t} className="hiw-card" onPointerMove={follow}
            initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={view}
            transition={{ duration: 1.1, delay: i * 0.14, ease }}>
            <div className="hiw-top">
              <span className="ring"><ValueIcon name={icon || t} /></span>
              <span className="hiw-no">{String(i + 1).padStart(2, '0')}<small>/{String(steps.length).padStart(2, '0')}</small></span>
            </div>
            <h3>{t}</h3>
            <p>{x}</p>
            <span className="hiw-bar" aria-hidden="true" />
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

// Why choose: three boxes in a line, each with a line icon that draws itself in.
export function WhyBoxes({ items }) {
  return (
    <ul className="why-row">
      {items.map(([t, sub, icon], i) => (
        <motion.li key={t} className="why-box" onPointerMove={follow}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={view}
          transition={{ duration: 1.1, delay: i * 0.14, ease }}>
          <span className="ring"><ValueIcon name={icon || t} /></span>
          <span className="no">{String(i + 1).padStart(2, '0')}</span>
          <b>{t}</b>
          {sub && <span className="sub-line">{sub}</span>}
        </motion.li>
      ))}
    </ul>
  );
}

// Orbits that turn slowly around NexCon. Pass `places` to set names on the outer ring (they stay
// upright as it turns); without them the ring carries empty tiles.
export function Orbit({ places }) {
  const dots = (r, n, off) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + off;
    return [200 + r * Math.cos(a), 200 + r * Math.sin(a)];
  });
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <circle className="o-ring" cx="200" cy="200" r="70" />
        <circle className="o-ring dash" cx="200" cy="200" r="120" />
        <circle className="o-ring" cx="200" cy="200" r="175" />
        <g className="o-spin slow">
          {places ? dots(175, places.length, 0.6).map(([x, y], i) => (
            <g key={places[i]} transform={`translate(${x} ${y})`}>
              <g className="o-place">
                <rect x="-46" y="-19" width="92" height="38" rx="19" />
                <text textAnchor="middle" dy="5">{places[i]}</text>
              </g>
            </g>
          )) : dots(175, 8, 0.3).map(([x, y], i) => <rect key={i} className="o-tile" x={x - 15} y={y - 15} width="30" height="30" rx="8" />)}
        </g>
        <g className="o-spin rev">
          {dots(120, 5, 1.1).map(([x, y], i) => <circle key={i} className={`o-dot${i === 0 ? ' acc' : ''}`} cx={x} cy={y} r={i === 0 ? 7 : 5} />)}
        </g>
        <g className="o-spin fast">
          {dots(70, 3, 0).map(([x, y], i) => <circle key={i} className="o-dot acc" cx={x} cy={y} r="3.5" />)}
        </g>
        <circle className="o-core" cx="200" cy="200" r="58" />
      </svg>
      <span className="o-name"><Logo /></span>
    </div>
  );
}
