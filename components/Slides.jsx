'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ease } from './motion';
import ValueIcon from './ValueIcon';

// Wide slides in one horizontal row: title first, then a large line icon below it.
// Swipe or scroll sideways, or use the arrows and dots.
export default function Slides({ items, label }) {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const f = () => {
      const w = el.firstElementChild?.offsetWidth || 1;
      setAt(Math.min(items.length - 1, Math.round(el.scrollLeft / w)));
    };
    el.addEventListener('scroll', f, { passive: true });
    return () => el.removeEventListener('scroll', f);
  }, [items.length]);
  const go = (i) => {
    const el = ref.current;
    const c = el.children[Math.max(0, Math.min(items.length - 1, i))];
    el.scrollTo({ left: c.offsetLeft - el.offsetLeft, behavior: 'smooth' });
  };
  return (
    <div className="slides">
      <ul className="slides-track" ref={ref} aria-label={label}>
        {items.map(([t], i) => (
          <motion.li key={t} className={`slide tone-${['navy', 'clay', 'sand'][i % 3]}`}
            initial={{ opacity: 0, x: 120 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1.2, delay: i * 0.15, ease }}>
            <span className="slide-no">{String(i + 1).padStart(2, '0')}<small>/{String(items.length).padStart(2, '0')}</small></span>
            <h3>{t}</h3>
            <span className="slide-icon"><ValueIcon name={t} /></span>
          </motion.li>
        ))}
      </ul>
      <div className="slides-nav">
        <div className="dots">
          {items.map(([t], i) => <button key={t} className={i === at ? 'on' : ''} onClick={() => go(i)} aria-label={`Show ${t}`} />)}
        </div>
        <div className="arrows">
          <button onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous">←</button>
          <button onClick={() => go(at + 1)} disabled={at === items.length - 1} aria-label="Next">→</button>
        </div>
      </div>
    </div>
  );
}
