'use client';
import { useEffect, useRef, useState } from 'react';
import { useCalm } from './motion';

// Photo cards that glide slowly from left to right in an endless loop. Visitors can drag the strip,
// swipe it, scroll it sideways or use the arrow keys; the glide waits while they do, then carries on.
// `photos` is a list of { src, title, name }. Without a `src` the card shows a labelled placeholder.
// The set is drawn three times so the loop never shows a gap; the copies are hidden from screen readers.
const SPEED = 34; // pixels a second

export default function PhotoStrip({ photos, label }) {
  const rail = useRef(null);
  const calm = useCalm();
  const [paused, setPaused] = useState(false);
  const still = calm || paused;

  useEffect(() => {
    const el = rail.current;
    const set = () => el.firstElementChild.offsetWidth / 3;
    let pos = set();
    let wait = 0;      // no gliding before this time
    let hover = false;
    let drag = null;
    let push = 0;      // speed left over from a drag, pixels a second
    let seen = false;
    let last = performance.now();
    let frame;
    el.scrollLeft = pos;

    const loop = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      // The visitor scrolled it by touch, trackpad or keyboard: follow them.
      if (!drag && Math.abs(el.scrollLeft - pos) > 1.5) { pos = el.scrollLeft; wait = now + 1400; push = 0; }
      if (!drag && seen) {
        if (Math.abs(push) > 8) { pos -= push * dt; push *= Math.exp(-3.2 * dt); }
        else if (!still && !hover && now > wait) pos -= SPEED * dt;
      }
      const w = set();
      if (pos < w * 0.5) { pos += w; if (drag) drag.from += w; }
      else if (pos >= w * 1.5) { pos -= w; if (drag) drag.from -= w; }
      if (Math.abs(el.scrollLeft - pos) > 0.4) el.scrollLeft = pos;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    // Mouse and pen drag. Touch already scrolls the strip natively.
    const down = (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      drag = { x: e.clientX, from: pos, at: performance.now(), px: e.clientX };
      push = 0;
      el.setPointerCapture(e.pointerId);
      el.classList.add('held');
    };
    const move = (e) => {
      if (!drag) return;
      const now = performance.now();
      pos = drag.from - (e.clientX - drag.x);
      if (now > drag.at) push = 0.7 * push + 0.3 * ((e.clientX - drag.px) / (now - drag.at)) * 1000;
      drag.at = now;
      drag.px = e.clientX;
    };
    const up = () => {
      if (!drag) return;
      if (performance.now() - drag.at > 90) push = 0;
      push = Math.max(-2400, Math.min(2400, push));
      drag = null;
      wait = performance.now() + 1400;
      el.classList.remove('held');
    };
    const over = (e) => { if (e.pointerType === 'mouse') hover = true; };
    const out = () => { hover = false; };
    const seeing = new IntersectionObserver(([x]) => { seen = x.isIntersecting; });
    seeing.observe(el);
    const on = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerenter: over, pointerleave: out };
    Object.entries(on).forEach(([k, f]) => el.addEventListener(k, f));
    return () => {
      cancelAnimationFrame(frame);
      seeing.disconnect();
      Object.entries(on).forEach(([k, f]) => el.removeEventListener(k, f));
    };
  }, [still]);

  const card = (p, i, copy) => (
    <li key={`${copy}-${i}`} className={`strip-card${i % 2 ? ' low' : ''}`} aria-hidden={copy > 0 || undefined}>
      <figure>
        {p.src ? (
          <>
            <img src={p.src} alt={copy ? '' : p.alt || p.title} loading="lazy" draggable="false" />
            <figcaption>{p.title}</figcaption>
          </>
        ) : (
          <span className={`strip-ph tone-${['navy', 'clay', 'sand'][i % 3]}`}>
            <i className="blob" /><i className="blob" />
            <span className="frame">
              <span className="ring"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="12" width="36" height="26" rx="4" /><circle cx="24" cy="25" r="7" /><path d="M17 12l3-5h8l3 5" /></svg></span>
              <span className="ph-title">{p.title}</span>
              <small>{p.name}.jpg</small>
            </span>
          </span>
        )}
      </figure>
    </li>
  );
  return (
    <>
      <div className="strip-rail" ref={rail} tabIndex={0} role="region" aria-label={`${label}. Drag or scroll sideways to see more.`}>
        <ul className="strip-track">{[0, 1, 2].map((copy) => photos.map((p, i) => card(p, i, copy)))}</ul>
      </div>
      <div className="wrap strip-foot">
        <span>Drag or scroll to look around</span>
        {!calm && <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>}
      </div>
    </>
  );
}
