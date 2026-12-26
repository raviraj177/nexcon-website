'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ease } from './motion';
import ValueIcon from './ValueIcon';

// Wide slides in one horizontal row. Click a tab, a slide, a dot or an arrow to shift along, or swipe.
// Each item is [title, text, points, icon]. With only a title the slide shows a large line icon below it;
// with text it opens out into a full description, and a row of tabs appears above.
export default function Slides({ items, label }) {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const full = items.some((x) => x[1]);
  useEffect(() => {
    const el = ref.current;
    const f = () => {
      const left = el.scrollLeft;
      if (left >= el.scrollWidth - el.clientWidth - 2) { setAt(items.length - 1); return; }
      const start = el.children[0].offsetLeft;
      let best = 0;
      [...el.children].forEach((c, i) => {
        if (Math.abs(c.offsetLeft - start - left) < Math.abs(el.children[best].offsetLeft - start - left)) best = i;
      });
      setAt(best);
    };
    el.addEventListener('scroll', f, { passive: true });
    return () => el.removeEventListener('scroll', f);
  }, [items.length]);
  const go = (i) => {
    const el = ref.current;
    const c = el.children[Math.max(0, Math.min(items.length - 1, i))];
    el.scrollTo({ left: c.offsetLeft - el.children[0].offsetLeft, behavior: 'smooth' });
  };
  return (
    <div className={`slides${full ? ' full' : ''}`}>
      {full && (
        <div className="slide-tabs">
          {items.map(([t], i) => <button key={t} type="button" aria-current={i === at || undefined} onClick={() => go(i)}>{t}</button>)}
        </div>
      )}
      <ul className="slides-track" ref={ref} aria-label={label}>
        {items.map(([t, text, points, icon], i) => (
          <motion.li key={t} className={`slide tone-${['navy', 'clay', 'sand'][i % 3]}${i === at ? ' on' : ''}`} onClick={() => i !== at && go(i)}
            initial={{ opacity: 0, x: 120 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1.2, delay: Math.min(i, 2) * 0.15, ease }}>
            {!full && <span className="slide-no">{String(i + 1).padStart(2, '0')}<small>/{String(items.length).padStart(2, '0')}</small></span>}
            {full && <span className="slide-icon"><ValueIcon name={icon || t} /></span>}
            <h3>{t}</h3>
            {text && <p>{text}</p>}
            {points && <ul>{points.map((x) => <li key={x}>{x}</li>)}</ul>}
            {!full && <span className="slide-icon"><ValueIcon name={icon || t} /></span>}
          </motion.li>
        ))}
      </ul>
      <div className="slides-nav">
        <div className="dots">
          {items.map(([t], i) => <button key={t} type="button" className={i === at ? 'on' : ''} onClick={() => go(i)} aria-label={`Show ${t}`} />)}
        </div>
        <div className="arrows">
          <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous">←</button>
          <button type="button" onClick={() => go(at + 1)} disabled={at === items.length - 1} aria-label="Next">→</button>
        </div>
      </div>
    </div>
  );
}
