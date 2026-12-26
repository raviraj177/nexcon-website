'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ease, Lines, useCalm } from './motion';

// Full-width hero for each service page: a softly blurred photo under a navy-to-ivory
// tint in the site's colours, with the service name set large on top.
// `src` comes from photo('heroes', <slug>); until that file exists a designed backdrop shows.
export default function ServiceHero({ label = 'Services', lines, src, tone = 'navy', className = '' }) {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ['0%', '0%'] : ['0%', '18%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], calm ? [1, 1] : [1, 0]);
  return (
    <section ref={ref} className={`svc-hero tone-${tone} ${className}`}>
      <motion.div className="svc-hero-bg" style={{ y }}
        initial={{ scale: calm ? 1.08 : 1.22, opacity: 0 }} animate={{ scale: 1.08, opacity: 1 }}
        transition={{ duration: 2.2, ease }}>
        {src ? <img src={src} alt="" /> : <span className="svc-hero-ph" aria-hidden="true"><i /><i /><i /></span>}
      </motion.div>
      <div className="svc-hero-blur" aria-hidden="true" />
      <div className="svc-hero-tint" aria-hidden="true" />
      <motion.div className="wrap" style={{ opacity: fade }}>
        <motion.span className="label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}>{label}</motion.span>
        <Lines as="h1" onLoad delay={0.45} lines={lines} />
      </motion.div>
    </section>
  );
}
