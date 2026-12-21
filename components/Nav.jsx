'use client';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from './content';
import { ease, easeInOut } from './motion';

export default function Nav() {
  const { scrollY } = useScroll();
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => {
    setHidden(v > 400 && v > (scrollY.getPrevious() ?? 0));
    setSolid(v > 20);
  });
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav ${solid ? 'solid' : ''} ${hidden && !open ? 'away' : ''} ${open ? 'open' : ''}`}>
        <div className="wrap">
          <Link href="/" className="logo" onClick={close}>Nex<b>con</b></Link>
          <nav className="links" aria-label="Main">
            {nav.map(([t, h]) => (
              <Link key={h} href={h} className={`ul ${path === h ? 'here' : ''}`}>{t}</Link>
            ))}
          </nav>
          <Link href="/#contact" className="btn small">Get started <span className="arr">→</span></Link>
          <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            <span /><span />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav className="sheet" aria-label="Mobile"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.8, ease: easeInOut }}>
            {nav.map(([t, h], i) => (
              <span className="mask" key={h}>
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }}
                  transition={{ delay: 0.25 + 0.06 * i, duration: 0.8, ease }}>
                  <Link href={h} onClick={close}>{t}</Link>
                </motion.span>
              </span>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
