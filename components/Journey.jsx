'use client';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { stages, throughout } from './content';
import { Lines, Reveal, useCalm, useMedia } from './motion';

function Stage({ s }) {
  return (
    <article className="stage">
      <span className="no">{s.n}</span>
      <h3>{s.name}</h3>
      <p className="tag">{s.line}</p>
      <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
    </article>
  );
}
function Always() {
  return (
    <article className="stage always">
      <span className="no">Supported throughout</span>
      <h3>{throughout.title}</h3>
      <p>{throughout.text}</p>
    </article>
  );
}

// On wide screens the stages pin and travel sideways as you scroll; elsewhere they stack.
export default function Journey() {
  const wide = useMedia('(min-width: 901px)');
  const calm = useCalm();
  const pinned = wide && !calm;
  const outer = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    if (!pinned) return;
    const measure = () => setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -dist]);

  return (
    <section className="journey" id="journey">
      <div className="wrap head">
        <div>
          <Reveal className="label">What we do</Reveal>
          <Lines lines={['One journey,', <em key="e">four stages.</em>]} />
        </div>
        <Reveal as="p" delay={0.2}>Every student moves from self-understanding to a confident application, with coaching alongside the whole way.</Reveal>
      </div>
      {pinned ? (
        <div ref={outer} style={{ height: `calc(100vh + ${dist}px)` }}>
          <div className="pin">
            <motion.div ref={track} className="track" style={{ x }}>
              {stages.map((s) => <Stage key={s.n} s={s} />)}
              <Always />
            </motion.div>
            <div className="bar"><motion.i style={{ scaleX: smooth }} /></div>
          </div>
        </div>
      ) : (
        <div ref={outer} className="track stacked">
          {stages.map((s) => <Reveal key={s.n}><Stage s={s} /></Reveal>)}
          <Reveal><Always /></Reveal>
        </div>
      )}
    </section>
  );
}
