'use client';
import { motion, useInView, useSpring } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { field } from './content';
import { useCalm } from './motion';

// The compass section on About us. The navigation triangle appears first, the inner circle and then the
// bigger outer circle grow out of the centre spinning opposite ways, and once they settle the eight
// points pop in around the compass, in order, each from a random direction. All timing is in globals.css
// under .field, which also holds the finished picture for reduced motion. From then on the triangle turns
// to the mouse (or to a tap, or the point reached by keyboard), and each point opens as you reach it.

const turns = (n) => Array.from({ length: n }, (_, i) => (i * 360) / n);

// Map contours: nested wavy loops around four hills, one in each quarter of the dial.
const contours = [[96, -98, 0.4], [98, 96, 2.1], [-97, 97, 3.6], [-98, -96, 5.2]].flatMap(([cx, cy, turn]) =>
  [12, 23, 34, 45, 56, 67, 78, 88].map((r) => {
    const points = turns(60).map((deg) => {
      const a = (deg * Math.PI) / 180;
      const d = r * (1 + 0.1 * Math.sin(3 * a + turn) + 0.06 * Math.sin(5 * a - turn));
      return `${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`;
    });
    return `M${points.join('L')}Z`;
  }));

const Layer = ({ name, children }) => (
  <svg className={`cmp-layer ${name}`} viewBox="-180 -180 360 360" aria-hidden="true">{children}</svg>
);

function CompassArt({ angle, onReady }) {
  return (
    <div className="compass" aria-hidden="true">
      <i className="cmp-shadow" />
      <Layer name="cmp-bezel">
        <circle r="167.5" fill="none" stroke="#0e1a30" strokeWidth="10" />
        <circle r="150" fill="none" stroke="#fbf8f2" strokeWidth="26" />
        <g fill="none" stroke="#0e1a30" strokeWidth="1.2">
          <circle r="172.5" /><circle r="162.5" /><circle r="138" />
        </g>
        {turns(4).map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <circle cy="-150.5" r="4" fill="#d97a3c" />
            <path d="M16.8 -149.6A150.5 150.5 0 0 1 149.6 -16.8" fill="none" stroke="#c4c6ca" />
          </g>
        ))}
      </Layer>
      <Layer name="cmp-dial">
        <clipPath id="cmp-clip"><circle r="137" /></clipPath>
        <circle r="137.5" fill="#fffdf9" stroke="#0e1a30" strokeWidth="1.2" />
        <g clipPath="url(#cmp-clip)" fill="none" stroke="#d5d5d6" strokeWidth=".8">
          {contours.map((d, i) => <path key={d} d={d} strokeDasharray={i % 8 === 7 ? '4 3' : undefined} />)}
        </g>
        <g stroke="#0e1a30">
          {turns(72).map((a) => (
            <path key={a} transform={`rotate(${a})`} stroke={a % 90 === 0 ? '#d97a3c' : undefined} strokeWidth={a % 30 ? 0.8 : a % 90 ? 1.6 : 2.4} d={a % 90 === 0 ? 'M0-137V-124' : a % 30 === 0 ? 'M0-132V-121' : 'M0-132V-126'} />
          ))}
        </g>
      </Layer>
      <Layer name="cmp-hub">
        <circle r="68.5" fill="none" stroke="#0e1a30" strokeWidth="9" />
        <circle r="64" fill="#fffdf9" />
        <g fill="none" stroke="#0e1a30" strokeWidth="1.3"><circle r="73" /><circle r="64" /></g>
        <circle r="42" fill="#fffdf9" stroke="#b3b6bd" />
        {turns(4).map((a) => (
          <g key={a} transform={`rotate(${a})`} strokeLinejoin="round">
            <path d="M0-104L-10-63.2Q-5-64.2 0-64Z" fill="#f5f1ea" />
            <path d="M0-104L10-63.2Q5-64.2 0-64Z" fill="#0e1a30" />
            <path d="M0-104L-10-63.2Q0-65 10-63.2Z" fill="none" stroke="#0e1a30" strokeWidth="1.2" />
            <path d="M0-43V-55" stroke="#b3b6bd" />
            <path d="M0-66V-86" transform="rotate(45)" stroke="#0e1a30" strokeWidth="1.2" />
            <path d="M0-47V-55" transform="rotate(45)" stroke="#b3b6bd" />
          </g>
        ))}
      </Layer>
      <motion.div className="cmp-turn" style={{ rotate: angle }} onAnimationEnd={(e) => e.animationName === 'cmp-spin-needle' && onReady()}>
        <Layer name="cmp-needle">
          <radialGradient id="cmp-glow"><stop offset=".25" stopColor="#d97a3c" stopOpacity=".38" /><stop offset="1" stopColor="#d97a3c" stopOpacity="0" /></radialGradient>
          <circle className="cmp-glow" r="40" fill="url(#cmp-glow)" />
          <g strokeLinejoin="round">
            <path d="M23-24L-28-1L-7 6L1 28Z" fill="#fff" stroke="#fff" strokeWidth="7" />
            <path d="M23-24L-28-1L-7 6Z" fill="#eba673" />
            <path d="M23-24L-7 6L1 28Z" fill="#d97a3c" />
            <path d="M23-24L-28-1L-7 6L1 28Z" fill="none" stroke="#0e1a30" strokeWidth="1.6" />
          </g>
        </Layer>
      </motion.div>
    </div>
  );
}

const icons = {
  book: <><path className="a" d="M5 13h38v25H28l-4 2-4-2H5z" /><path className="p" d="M24 14c-4-4-9-4-15-4v24c6 0 11 0 15 4 4-4 9-4 15-4V10c-6 0-11 0-15 4zM24 14v24" /><path className="o" d="M13 16c3 0 5 .4 7 1.4M13 21c3 0 5 .4 7 1.4M13 26c3 0 5 .4 7 1.4M28 28c2-1 4-1.4 7-1.4" /><path className="l" d="M29 24c0-6 2-9 6-10 0 5-2 8-6 10z" /></>,
  lens: <><path className="a" d="M30 32l3-3 9 9a2.6 2.6 0 0 1-3.6 3.6z" /><circle className="a" cx="20" cy="20" r="15" /><circle className="p" cx="20" cy="20" r="10.5" /><path className="o" d="M20 14v12M14.5 18c3 0 5.5 1 5.5 4M25.5 16.5c-3 0-5.5 1-5.5 4" /></>,
  notes: <><path className="p" d="M10 6h27v35H10z" /><path className="a" d="M10 6h4v35h-4z" /><path className="l" d="M7 11h5M7 17h5M7 23h5M7 29h5M7 35h5" /><path className="o" d="M19 14h13M19 20h13M19 26h7" /><path className="a" d="M36 24h7v8L32 44l-8-8z" /><circle className="p" cx="39" cy="28" r="1.3" /></>,
  route: <><path className="l dash" d="M14 41h21c7 0 7-10 0-10h-8c-6 0-6-8 3-8" /><path className="a" d="M14 41C8 33 6 30 6 26a8 8 0 0 1 16 0c0 4-2 7-8 15z" /><circle className="p" cx="14" cy="26" r="3" /><path className="a" d="M35 24c-5-7-7-9-7-12.5a7 7 0 0 1 14 0C42 15 40 17 35 24z" /><circle className="p" cx="35" cy="11.5" r="2.7" /></>,
  folder: <><path className="a" d="M7 17h8v23H7z" /><path className="p" d="M13 6h17l7 7v18H13z" /><path className="l" d="M30 6v7h7" /><path className="o" d="M18 15h8M18 20h14" /><path className="a" d="M13 25h30l-6 16H7z" /></>,
  pencil: <><path className="l" d="M16 42h26" /><path className="a" d="M11 30L32 9l8 8-21 21z" /><path className="t" d="M32 9l3-3a3 3 0 0 1 4 0l4 4a3 3 0 0 1 0 4l-3 3z" /><path className="p" d="M11 30l8 8-12 4z" /><path className="l" d="M15 34L36 13" /></>,
  fork: <><path className="s" d="M27 24c-1-8-5-11-11-11V8L5 16l11 8v-5c4 0 6 2 6 7z" /><path className="a" d="M20 43V29c0-9 5-15 13-15V8l11 8-11 8v-5c-5 0-7 4-7 10v14z" /></>,
  star: <><path className="l" d="M24 2v44M2 24h44" /><circle className="a" cx="24" cy="24" r="18.5" /><circle className="p" cx="24" cy="24" r="14.5" /><path className="a" d="M24 11l2 6.7 6-1.9-1.9 6L37 24l-6.9 2.2 1.9 6-6-1.9L24 37l-2-6.7-6 1.9 1.9-6L11 24l6.9-2.2-1.9-6 6 1.9z" /><circle className="p" cx="24" cy="24" r="2.5" /></>,
};

// The eight directions in a new order each visit, nudged so they never look measured.
function randomWays() {
  const list = turns(8);
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list.map((deg) => ((deg + Math.random() * 30 - 15) * Math.PI) / 180);
}

// Where each point sits, clockwise from the top: --x and --y run from -1 to 1 across the ring.
const spots = turns(8).map((deg) => {
  const a = (deg * Math.PI) / 180;
  const x = +Math.sin(a).toFixed(3);
  return { x, y: +(-Math.cos(a)).toFixed(3), side: x > 0.1 ? 'right' : x < -0.1 ? 'left' : deg ? 'bottom' : 'top' };
});

function Point({ point, i, from, open, onOpen, onFocus }) {
  const ref = useRef(null);
  const { x, y, side } = spots[i];
  return (
    <li ref={ref} className={`point ${side}${open ? ' open' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && onOpen()}
      style={{ '--i': i, '--x': x, '--y': y, '--fx': Math.cos(from).toFixed(3), '--fy': Math.sin(from).toFixed(3) }}>
      <div className="point-in">
        <span className="point-icon" aria-hidden="true"><svg viewBox="0 0 48 48">{icons[point.icon]}</svg></span>
        <div className="point-text">
          <h3>
            <button type="button" aria-expanded={open} onClick={onOpen}
              onFocus={(e) => e.target.matches(':focus-visible') && onFocus(ref.current.querySelector('.point-icon'))}>
              {point.title}
            </button>
          </h3>
          <div className="point-more"><p>{point.text}</p></div>
        </div>
      </div>
    </li>
  );
}

const middle = (el) => {
  const b = el.getBoundingClientRect();
  return [b.left + b.width / 2, b.top + b.height / 2];
};

export default function Compass() {
  const section = useRef(null);
  const stage = useRef(null);
  const target = useRef(null); // what the triangle points at, in screen coordinates
  const seen = useInView(stage, { once: true, amount: 0.55 });
  const calm = useCalm();
  const [settled, setSettled] = useState(false);
  const [open, setOpen] = useState(0);
  const [from, setFrom] = useState(() => turns(8).map(() => 0));
  useEffect(() => setFrom(randomWays()), []);
  const angle = useSpring(0, { stiffness: 170, damping: 30 }); // damped enough to never swing past
  const ready = settled || calm;

  const aim = useCallback(() => {
    if (!ready || !target.current) return;
    const [cx, cy] = middle(stage.current.querySelector('.compass'));
    const dx = target.current[0] - cx;
    const dy = target.current[1] - cy;
    if (Math.hypot(dx, dy) < 12) return; // right on the centre there is no direction to point in
    const to = (Math.atan2(dy, dx) * 180) / Math.PI + 45; // the drawing points up and right
    const from = angle.get();
    const next = from + ((((to - from) % 360) + 540) % 360) - 180; // the short way round
    if (calm) angle.jump(next); else angle.set(next);
  }, [ready, calm, angle]);

  // Turn to wherever the mouse already is once the intro ends, and keep up when the page scrolls under it.
  useEffect(() => {
    aim();
    const onScroll = () => {
      const b = section.current.getBoundingClientRect();
      if (target.current && target.current[1] >= b.top && target.current[1] <= b.bottom) aim();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [aim]);

  const pointAt = (xy) => { target.current = xy; aim(); };
  const follow = (e) => pointAt([e.clientX, e.clientY]);

  return (
    <section ref={section} className={`pad flush field${seen ? ' on' : ''}${ready ? ' settled' : ''}`} onPointerMove={follow} onPointerDown={follow}>
      <div className="wrap">
        <div className="field-head">
          <h2>
            <span className="mask"><span>{field.title[0]}</span></span>{' '}
            <span className="mask"><span>{field.title[1]} <em>{field.title[2]}</em></span></span>
          </h2>
          <p>{field.text}</p>
        </div>
        <div ref={stage} className="field-stage">
          <CompassArt angle={angle} onReady={() => setSettled(true)} />
          <ol>
            {field.points.map((point, i) => (
              <Point key={point.title} point={point} i={i} from={from[i]} open={open === i}
                onOpen={() => setOpen(i)} onFocus={(el) => pointAt(middle(el))} />
            ))}
          </ol>
        </div>
        {/* small screens have no room beside the points, so the open one is read here */}
        <p key={open} className="field-open" aria-live="polite">{field.points[open].text}</p>
        <p className="field-result"><b>{field.result[0]}</b> {field.result[1]}</p>
      </div>
    </section>
  );
}
