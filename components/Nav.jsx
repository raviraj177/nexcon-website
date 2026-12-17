'use client';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { nav } from './content';
import { ease } from './motion';

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => {
    setHidden(v > 200 && v > scrollY.getPrevious());
    setSolid(v > 20);
  });
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <header className={`nav ${solid ? 'solid' : ''} ${hidden && !open ? 'away' : ''}`}>
        <a href="#top" className="logo" onClick={() => setOpen(false)}>NexCon</a>
        <nav className="links" aria-label="Main">
          {nav.map(([t, h]) => <a key={h} href={h}>{t}</a>)}
        </nav>
        <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : 'Menu'}</button>
        <motion.i className="progress" style={{ scaleX: scrollYProgress }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav className="sheet" aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {nav.map(([t, h], i) => (
              <motion.a key={h} href={h} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i, duration: 0.6, ease }}>{t}</motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
