'use client';
import { motion } from 'framer-motion';
import { easeInOut, useCalm } from './motion';

// Thin line icons for the core values. Each one draws itself in when it scrolls into view.
const icons = {
  // Clarity first: a lens bringing one point into focus.
  'Clarity first': ['M24 6a18 18 0 1 1 0 36a18 18 0 1 1 0-36', 'M24 15a9 9 0 1 1 0 18a9 9 0 1 1 0-18', 'M24 2v8M24 38v8M2 24h8M38 24h8'],
  // Purpose over prestige: a compass needle pointing its own way.
  'Purpose over prestige': ['M24 4a20 20 0 1 1 0 40a20 20 0 1 1 0-40', 'M31 17l-4.5 9.5L17 31l4.5-9.5z', 'M24 8v3M24 37v3M8 24h3M37 24h3'],
  // Own your path: a winding route with your marker at the end.
  'Own your path': ['M8 42c10 0 10-10 16-10s8-8 0-10-6-10 4-12', 'M30 4.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 1 1 0-9', 'M6 42h4'],
  // Respect every hour: a clock face.
  'Respect every hour': ['M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38', 'M24 13v11l7 5', 'M24 8v2M24 38v2M8 24h2M38 24h2'],
  // Grow daily: a sprout rising from a line.
  'Grow daily': ['M6 42h36', 'M24 42V20', 'M24 26c0-8-6-12-13-12 0 8 6 12 13 12z', 'M24 20c0-7 5-11 12-11 0 7-5 11-12 11z'],
};

export default function ValueIcon({ name }) {
  const calm = useCalm();
  const paths = icons[name] || [];
  return (
    <motion.svg className="value-icon" viewBox="0 0 48 48" aria-hidden="true" initial="hide" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }}>
      {paths.map((d, i) => (
        <motion.path key={i} d={d}
          variants={{ hide: { pathLength: calm ? 1 : 0, opacity: calm ? 1 : 0 }, show: { pathLength: 1, opacity: 1 } }}
          transition={{ duration: 1.4, delay: 0.15 + i * 0.18, ease: easeInOut }} />
      ))}
    </motion.svg>
  );
}
