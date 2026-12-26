'use client';
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useCalm } from './motion';

// The right half of the paper is cut into thin strips, each hinged on the one before,
// so the sheet bends like newsprint while it turns instead of swinging like a door.
const STRIPS = 10;
const BEND = 9; // most each strip bends against its neighbour, in degrees
const rad = Math.PI / 180;

const hinge = (p) => -180 * (1 - p);
// The free edge leads as the page is lifted, then trails as it is laid flat.
const bend = (p) => BEND * Math.sin(2 * Math.PI * p) * (p < 0.5 ? 0.7 : 1);
const angle = (p, i) => Math.max(-180, Math.min(0, hinge(p) + i * bend(p)));
// How far right of the fold the free edge has got, from -1 (folded) to 1 (flat).
const reach = (p) => Array.from({ length: STRIPS }, (_, i) => Math.cos(angle(p, i) * rad)).reduce((a, b) => a + b) / STRIPS;

const tone = (p, i) => `rgba(42,34,19,${(0.34 * Math.abs(Math.sin(angle(p, Math.max(0, i)) * rad))).toFixed(3)})`;
// Faces are a little wider than their strip to hide the joins; this is the strip's own width.
const W = '(100% - 1.5px)';

function Strip({ i, p, src, cover }) {
  const rotateY = useTransform(p, (v) => angle(v, i) - (i ? angle(v, i - 1) : 0));
  // Shaded from one edge of the strip to the other, so neighbouring strips blend into one curve.
  const shade = useTransform(p, (v) => `linear-gradient(90deg, ${tone(v, i - 0.5)}, ${tone(v, i + 0.5)})`);
  return (
    <motion.span className="np-strip" style={{ rotateY, ...(i ? { left: '100%', width: '100%' } : { left: '50%', width: `${50 / STRIPS}%` }) }}>
      <span className="np-face">
        <span className="np-page" style={{ width: `calc(${W} * ${STRIPS * 2})`, left: `calc(${W} * ${-(STRIPS + i)})` }}><img src={src} alt="" /></span>
        <motion.span className="np-shade" style={{ backgroundImage: shade }} />
      </span>
      <span className="np-face np-back">
        <img src={cover} alt="" style={{ width: `calc(${W} * ${STRIPS})`, left: `calc(1.5px + ${W} * ${-(STRIPS - 1 - i)})` }} />
        <motion.span className="np-shade" style={{ backgroundImage: shade }} />
      </span>
      {i < STRIPS - 1 && <Strip i={i + 1} p={p} src={src} cover={cover} />}
    </motion.span>
  );
}

// A newspaper that arrives folded in half and opens from left to right once it is on screen.
export default function Newspaper({ src, cover, alt, width, height }) {
  const ref = useRef(null);
  const calm = useCalm();
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [open, setOpen] = useState(false);
  const p = useMotionValue(0);

  useEffect(() => {
    if (calm) { setOpen(true); return undefined; }
    if (!inView) return undefined;
    let run;
    let stopped = false;
    // Wait for the pictures so the paper never opens blank.
    const pictures = [...ref.current.querySelectorAll('img')].map((img) => img.decode().catch(() => {}));
    Promise.all(pictures).then(() => {
      if (stopped) return;
      run = animate(p, 1, { duration: 2.6, delay: 0.5, ease: [0.55, 0.05, 0.25, 1], onComplete: () => setOpen(true) });
    });
    return () => { stopped = true; run?.stop(); };
  }, [calm, inView, p]);

  // Folded, the paper sits in the middle of its column and slides back as it widens.
  const x = useTransform(p, (v) => `${25 * (1 - v)}%`);
  const lift = useTransform(p, (v) => 9 * Math.sin(Math.PI * v));
  const cast = useTransform(p, (v) => (v < 0.5 ? 0.5 : 0.5 * Math.max(0, 1 - (v - 0.5) * 2.4)));
  const spread = useTransform(p, (v) => 0.5 + 0.49 * Math.max(0, reach(v)));

  return (
    <motion.span ref={ref} className={`newspaper${open ? ' is-open' : ''}`} style={{ x: open ? 0 : x }}>
      <motion.span className="np-ground" style={{ scaleX: open ? 1 : spread }} />
      <span className="np-page np-flat"><img src={src} width={width} height={height} alt={alt} /></span>
      {!open && (
        <span className="np-fold" aria-hidden="true">
          <motion.span className="np-left" style={{ rotateY: lift }}>
            <span className="np-face">
              <span className="np-page" style={{ width: '200%', left: 0 }}><img src={src} alt="" /></span>
              <motion.span className="np-cast" style={{ opacity: cast }} />
            </span>
          </motion.span>
          <Strip i={0} p={p} src={src} cover={cover} />
        </span>
      )}
    </motion.span>
  );
}
