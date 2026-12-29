'use client';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { completeJourney, nav } from './content';
import Logo from './Logo';
import { ease, easeInOut } from './motion';
import { skipOpening } from './Opening';

const norm = (p) => (p || '/').replace(/\/?$/, '/');

export default function Nav() {
  const { scrollY } = useScroll();
  const path = norm(usePathname());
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
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { if (path !== '/') skipOpening(); }, [path]);
  const close = () => setOpen(false);
  // The home page and the service pages open on a dark picture, so the bar starts light there.
  const over = path === '/' || /\/services\/[^/]+\/$/.test(path);
  const here = (h) => (h === '/' ? path === '/' : path.startsWith(h));

  return (
    <>
      <header className={`nav ${solid ? 'solid' : ''} ${over && !solid ? 'over' : ''} ${hidden && !open ? 'away' : ''} ${open ? 'open' : ''}`}>
        <div className="wrap">
          <Link href="/" className="logo" aria-label="NexCon home" onClick={close}><Logo /></Link>
          <nav className="links" aria-label="Main">
            {nav.map(([t, h, sub]) => (
              <div key={h} className={sub ? 'has-sub' : ''}>
                <Link href={h} className={`ul ${here(h) ? 'here' : ''}`} aria-current={here(h) ? 'page' : undefined}>{t}</Link>
                {sub && (
                  <div className="sub">
                    <div className="sub-in">
                      {/* Each name draws a line that turns a right angle and drops into the complete journey. */}
                      {sub.map(([st, sh]) => (
                        <Link key={sh} href={sh} className={`sub-one ${here(sh) ? 'here' : ''}`}><b>{st}</b><i className="across" /><i className="down" /></Link>
                      ))}
                      <Link href={completeJourney[1]} className="sub-all"><b>{completeJourney[0]}</b><span>{completeJourney[2]}</span></Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <Link href="/contact/" className="btn small">Get started <span className="arr">→</span></Link>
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
            {[['Home', '/'], ...nav].map(([t, h, sub], i) => (
              <div key={h}>
                <span className="mask">
                  <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }}
                    transition={{ delay: 0.25 + 0.06 * i, duration: 0.8, ease }}>
                    <Link href={h} onClick={close} className={here(h) ? 'here' : ''} aria-current={here(h) ? 'page' : undefined}>{t}</Link>
                  </motion.span>
                </span>
                {sub && (
                  <motion.div className="sheet-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                    {[...sub, completeJourney].map(([st, sh]) => <Link key={sh} href={sh} onClick={close}>{st}</Link>)}
                  </motion.div>
                )}
              </div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
