'use client';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export const ease = [0.22, 1, 0.36, 1];
const view = { once: true, amount: 0.3 };

// False during server render, so server and client markup always match.
export function useCalm() {
  const reduced = useReducedMotion();
  const [calm, setCalm] = useState(false);
  useEffect(() => setCalm(!!reduced), [reduced]);
  return calm;
}

export function FadeUp({ children, delay = 0, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={view} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </motion.div>
  );
}

// Headline lines rise out of a mask, one after another. The parent is observed, not the hidden text.
export function Lines({ as = 'h2', lines, className, delay = 0 }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hide" whileInView="show" viewport={view}
      transition={{ staggerChildren: 0.12, delayChildren: delay }}>
      {lines.map((l) => (
        <span className="mask" key={l}>
          <motion.span variants={{ hide: { y: '115%' }, show: { y: 0 } }} transition={{ duration: 1.1, ease }}>{l}</motion.span>{' '}
        </span>
      ))}
    </Tag>
  );
}

// Image slot: wipes open and drifts gently on scroll. Pass `src` once real photos are ready.
export function Picture({ src, alt = '', label, tone = 'a', className = '' }) {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ['0%', '0%'] : ['-7%', '7%']);
  return (
    <motion.div ref={ref} className={`picture ${className}`} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div className="reveal"
        variants={{ hide: { clipPath: 'inset(12% 8% 12% 8%)', opacity: 0 }, show: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } }}
        transition={{ duration: 1.3, ease }}>
        <motion.div className={`plate tone-${tone}`} style={{ y }}>
          {src ? <img src={src} alt={alt} loading="lazy" /> : <span>{label}</span>}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
