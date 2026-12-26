'use client';
import { motion } from 'framer-motion';
import { Mark } from './Logo';
import { ease } from './motion';

// One letter per acceptance. They rise out of the envelope in turn, then each seal is ticked.
export default function Envelope({ cohort, acceptances }) {
  const n = acceptances.length;
  return (
    <motion.div className="envelope" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.35 }}>
      <ul className="letters">
        {acceptances.map(([name, course], i) => (
          <motion.li key={name} variants={{ hide: { y: (n - i) * 110 + 130 }, show: { y: 0 } }}
            transition={{ duration: 1.2, delay: i * 0.13, ease }}>
            <div className="letter">
              <div><span>{name}</span>{course && <small>{course}</small>}</div>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="14" />
                <motion.path d="M10 16.5l4.2 4.2L22.5 12" variants={{ hide: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
                  transition={{ duration: 0.5, delay: 0.8 + i * 0.13, ease }} />
              </svg>
            </div>
          </motion.li>
        ))}
      </ul>
      <div className="pocket">
        <p>{n} university {n === 1 ? 'acceptance' : 'acceptances'}</p>
        <span className="stamp" aria-hidden="true"><Mark />{cohort}</span>
      </div>
    </motion.div>
  );
}
