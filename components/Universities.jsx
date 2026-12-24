'use client';
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll, useSpring, useVelocity, wrap } from 'framer-motion';
import { useRef, useState } from 'react';
import { useCalm } from './motion';

function Tile({ u }) {
  return (
    <li className="uni">
      <span className="uni-logo">
        {u.logo ? <img src={u.logo} alt="" draggable="false" /> : <span aria-hidden="true">{u.short}</span>}
      </span>
      <span className="uni-name">{u.name}</span>
    </li>
  );
}

// One endless row. It drifts by itself, speeds up with the page scroll, and can be
// dragged or swiped. The set is drawn three times so the loop never shows a gap.
function Row({ items, dir, paused, boost }) {
  const track = useRef(null);
  const x = useMotionValue(0);
  const held = useRef(false);
  const over = useRef(false);
  const fling = useRef(0);
  useAnimationFrame((_, dt) => {
    const w = track.current ? track.current.scrollWidth / 3 : 0;
    if (!w || held.current) return;
    const s = Math.min(dt, 50) / 1000;
    const drift = paused || over.current ? 0 : dir * 34 * (1 + Math.min(Math.abs(boost.get()) / 260, 7));
    x.set(wrap(-w, 0, x.get() + (drift + fling.current) * s));
    fling.current *= Math.exp(-3 * s);
  });
  return (
    <motion.div className="uni-row"
      onPointerEnter={(e) => { over.current = e.pointerType === 'mouse'; }}
      onPointerLeave={() => { over.current = false; }}
      onPanStart={() => { held.current = true; fling.current = 0; }}
      onPan={(_, i) => {
        const w = track.current.scrollWidth / 3;
        x.set(wrap(-w, 0, x.get() + i.delta.x));
      }}
      onPanEnd={(_, i) => { held.current = false; fling.current = i.velocity.x; }}>
      <motion.div className="uni-track" ref={track} style={{ x }}>
        {[0, 1, 2].map((k) => (
          <ul key={k} aria-hidden={k > 0 || undefined}>{items.map((u) => <Tile key={u.file} u={u} />)}</ul>
        ))}
      </motion.div>
    </motion.div>
  );
}

// Universities where our peer network studies: two rows gliding in opposite directions.
// With reduced motion it is a still grid. Logos come from public/images/universities/.
export default function Universities({ items }) {
  const ref = useRef(null);
  const seen = useInView(ref, { margin: '200px 0px' });
  const calm = useCalm();
  const [paused, setPaused] = useState(false);
  const { scrollY } = useScroll();
  const boost = useSpring(useVelocity(scrollY), { stiffness: 220, damping: 50 });
  const half = Math.ceil(items.length / 2);
  if (calm) return <ul className="uni-grid" aria-label="Universities in our peer network">{items.map((u) => <Tile key={u.file} u={u} />)}</ul>;
  return (
    <div className="unis" ref={ref} role="group" aria-label="Universities in our peer network">
      <Row items={items.slice(0, half)} dir={-1} paused={paused || !seen} boost={boost} />
      <Row items={items.slice(half)} dir={1} paused={paused || !seen} boost={boost} />
      <button type="button" className="uni-pause ul" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
    </div>
  );
}
