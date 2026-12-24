'use client';
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useCalm } from './motion';

// One figure over its photo. A single progress value drives both, so the photo comes
// up out of the navy exactly as the number climbs, and stays soft under the tint.
function Stat({ to, label, src, delay }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const calm = useCalm();
  const p = useMotionValue(0);
  const [v, setV] = useState(0);
  useEffect(() => p.on('change', (x) => setV(Math.round(to * x))), [p, to]);
  useEffect(() => {
    if (!seen) return;
    if (calm) { p.set(1); return; }
    const c = animate(p, 1, { duration: 2.8, delay, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [seen, calm, delay, p]);
  const opacity = useTransform(p, [0, 1], [0, 0.92]);
  const scale = useTransform(p, [0, 1], [1.28, 1.06]);
  const filter = useTransform(p, (x) => `blur(${(22 - 19.5 * x).toFixed(1)}px) saturate(.6)`);
  return (
    <li ref={ref} className="stat">
      <motion.div className="stat-bg" style={{ opacity, scale, filter }} aria-hidden="true">
        {src ? <img src={src} alt="" loading="lazy" /> : <i />}
      </motion.div>
      <div className="stat-tint" aria-hidden="true" />
      <p>
        <span className="sr">{to.toLocaleString('en-IN')}+ </span>
        <b aria-hidden="true">{v.toLocaleString('en-IN')}<sup>+</sup></b>
        <span>{label}</span>
      </p>
    </li>
  );
}

export default function Stats({ items }) {
  return (
    <section aria-label="We help you navigate">
      <ul className="stats">
        {items.map((s, i) => <Stat key={s.label} {...s} delay={i * 0.45} />)}
      </ul>
    </section>
  );
}
