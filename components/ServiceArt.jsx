'use client';
import { motion } from 'framer-motion';
import { easeInOut, useCalm } from './motion';

// Line drawings that stand in for each service photo until a real one is added.
// Same thin-stroke style as the core value icons; `a` marks the accent stroke.
const art = {
  resume: [
    'M52 18h40l16 16v68H52z', 'M92 18v16h16', 'M62 42h18', 'M62 54h36', 'M62 64h36', 'M62 74h24',
    ['a', 'M108 78a12 12 0 1 1 0 24a12 12 0 1 1 0-24'], ['a', 'M102 90l4 4 8-8'],
  ],
  internship: [
    'M40 50h76v48H40z', 'M64 50v-9h28v9', 'M40 72h76', 'M74 67h8v10h-8z',
    ['a', 'M116 44l20-20'], ['a', 'M124 24h12v12'],
  ],
  psychometric: [
    'M80 20L120 49L105 96H55L40 49z', 'M80 40L101 55L93 79H67L59 55z',
    'M80 62V20M80 62L120 49M80 62L105 96M80 62L55 96M80 62L40 49',
    ['a', 'M80 30L110 52L96 84L64 87L52 54z'],
  ],
  roadmap: [
    'M24 104C58 104 48 76 80 76S102 46 128 46', 'M21 104a3 3 0 1 1 6 0a3 3 0 1 1-6 0', 'M77 76a3 3 0 1 1 6 0a3 3 0 1 1-6 0',
    ['a', 'M128 46V18'], ['a', 'M128 18h18l-5 7 5 7h-18'],
  ],
  peers: [
    'M50 30a10 10 0 1 1 0 20a10 10 0 1 1 0-20', 'M110 30a10 10 0 1 1 0 20a10 10 0 1 1 0-20',
    'M34 70c3-9 9-13 16-13s13 4 16 13', 'M94 70c3-9 9-13 16-13s13 4 16 13', 'M64 40h32',
    ['a', 'M80 76a10 10 0 1 1 0 20a10 10 0 1 1 0-20'], ['a', 'M64 116c3-9 9-13 16-13s13 4 16 13'], ['a', 'M56 58l14 18M104 58l-14 18'],
  ],
  essay: [
    'M30 36h54', 'M30 50h62', 'M30 64h44', 'M30 78h36',
    'M124 18l14 14-40 40-20 6 6-20z', 'M118 24l14 14', 'M98 72l-6-6',
    ['a', 'M30 98c18-10 36 10 56 0s32-6 44 0'],
  ],
  coaching: [
    'M22 86h116', 'M80 46V32', 'M54 56l-9-9', 'M106 56l9-9', 'M44 76H32', 'M116 76h12', 'M46 100h68', 'M62 112h36',
    ['a', 'M52 86a28 28 0 0 1 56 0'],
  ],
  compass: [
    'M80 16a44 44 0 1 1 0 88a44 44 0 1 1 0-88', 'M80 26a34 34 0 1 1 0 68a34 34 0 1 1 0-68',
    'M80 16v8M80 96v8M36 60h8M116 60h8',
    ['a', 'M94 46l-9 19-19 9 9-19z'],
  ],
  summit: [
    'M20 102L62 42l20 26 14-18 44 52z', 'M54 54l8 5 7-7', 'M20 102h120',
    ['a', 'M62 42V16'], ['a', 'M62 16h16l-5 6 5 6H62'],
  ],
};

export default function ServiceArt({ name }) {
  const calm = useCalm();
  const paths = (art[name] || []).map((p) => (Array.isArray(p) ? p : ['', p]));
  return (
    <motion.svg className="svc-art" viewBox="0 0 160 120" aria-hidden="true" initial="hide" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }}>
      <circle className="ring" cx="80" cy="60" r="58" />
      {paths.map(([k, d], i) => (
        <motion.path key={i} d={d} className={k === 'a' ? 'acc' : undefined}
          variants={{ hide: { pathLength: calm ? 1 : 0, opacity: calm ? 1 : 0 }, show: { pathLength: 1, opacity: 1 } }}
          transition={{ duration: 1.4, delay: 0.4 + i * 0.12, ease: easeInOut }} />
      ))}
    </motion.svg>
  );
}
