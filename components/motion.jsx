'use client';
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export const ease = [0.22, 1, 0.36, 1];
export const easeInOut = [0.65, 0, 0.35, 1];
const view = { once: true, margin: '0px 0px -12% 0px' };

// False during server render, so server and client markup always match.
export function useCalm() {
  const reduced = useReducedMotion();
  const [calm, setCalm] = useState(false);
  useEffect(() => setCalm(!!reduced), [reduced]);
  return calm;
}

export function useMedia(q) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const m = matchMedia(q);
    const f = () => setOn(m.matches);
    f();
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, [q]);
  return on;
}

// Fade and rise into view.
export function Reveal({ children, delay = 0, y = 36, as = 'div', className, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={view} transition={{ duration: 1.1, delay, ease }} {...rest}>
      {children}
    </Tag>
  );
}

// Headline lines rise out of a clipping mask, one after another.
export function Lines({ as = 'h2', lines, className, delay = 0, onLoad = false }) {
  const Tag = motion[as];
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: view };
  return (
    <Tag className={className} initial="hide" {...trigger}
      transition={{ staggerChildren: 0.12, delayChildren: delay }}>
      {lines.map((l, i) => (
        <span className="mask" key={i}>
          <motion.span variants={{ hide: { y: '110%' }, show: { y: 0 } }} transition={{ duration: 1.25, ease }}>{l}</motion.span>
        </span>
      ))}
    </Tag>
  );
}

// A statement whose words light up as it scrolls through the screen.
export function Words({ text, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => <Word key={i} p={scrollYProgress} at={i / words.length} n={words.length}>{w}</Word>)}
    </p>
  );
}
function Word({ p, at, n, children }) {
  const calm = useCalm();
  const o = useTransform(p, [at, at + 1 / n], [0.14, 1]);
  return <><motion.span style={{ opacity: calm ? 1 : o }}>{children}</motion.span>{' '}</>;
}

// Counts up once when it scrolls into view.
export function Counter({ to }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const calm = useCalm();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (calm) { setV(to); return; }
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen, calm, to]);
  return <span ref={ref}>{v.toLocaleString('en-IN')}</span>;
}

// Image slot: wipes open, settles from a slight zoom and drifts on scroll.
// Pass `src` and `alt` once real photos are ready; until then it shows a toned plate.
// `slot` names the file to add, shown on the empty placeholder.
// `art` is a designed drawing shown instead of the empty placeholder until the photo is added.
export function Picture({ src, alt = '', label, tone = 'navy', className = '', drift = 8, slot, art, person = false }) {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ['0%', '0%'] : [`-${drift}%`, `${drift}%`]);
  return (
    <motion.div ref={ref} className={`picture ${className}`} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div className="clip"
        variants={{ hide: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.5, ease: easeInOut }}>
        <motion.div className={`plate tone-${tone}`} style={{ y }}
          variants={{ hide: { scale: 1.18 }, show: { scale: 1 } }} transition={{ duration: 2, ease }}>
          {src ? <img src={src} alt={alt} loading="lazy" /> : art ? <span className="art">{art}</span> : slot ? (
            <span className="slot">
              {person
                ? <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="8" /><path d="M8 42c2.5-8.5 8.6-13 16-13s13.5 4.5 16 13" /></svg>
                : <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="10" width="36" height="28" rx="3" /><circle cx="17" cy="20" r="3.5" /><path d="M6 33l11-9 8 6 6-5 11 9" /></svg>}
              <span>{label}</span>
              <small>{slot}</small>
            </span>
          ) : <span>{label}</span>}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
