'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Lines, useCalm } from './motion';

// A full-bleed photo that opens out from an inset frame and drifts as you pass it.
export default function Band({ lines, note, src, alt = '' }) {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress: inP } = useScroll({ target: ref, offset: ['start 90%', 'start 15%'] });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const inset = useTransform(inP, [0, 1], ['inset(8% 6% 8% 6% round 6px)', 'inset(0% 0% 0% 0% round 0px)']);
  const y = useTransform(pass, [0, 1], ['-8%', '8%']);
  return (
    <motion.section ref={ref} className="band" style={{ clipPath: calm ? 'none' : inset }}>
      <motion.div className="plate tone-dusk" style={{ y: calm ? 0 : y }}>
        {src && <img src={src} alt={alt} loading="lazy" />}
      </motion.div>
      <div className="wrap cap">
        <Lines lines={lines} />
        {note && <small>{note}</small>}
      </div>
    </motion.section>
  );
}
