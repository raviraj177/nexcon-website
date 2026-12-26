'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { email } from './content';
import { ease, easeInOut } from './motion';

// The four services as a staircase. Once the stairs are in view, the orange line climbs them one step
// at a time, from career discovery up to university applications.
const draw = (axis, duration, delay) => ({
  hide: { [axis]: 0 },
  show: { [axis]: 1, transition: { duration, delay, ease: easeInOut } },
});
export function Staircase({ steps }) {
  return (
    <motion.ol className="stairs" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      {steps.map((s, i) => (
        <li key={s.href} style={{ '--i': i }}>
          <motion.i className="tread" aria-hidden="true" variants={draw('scaleX', 0.6, i * 0.75)} />
          {i > 0 && <motion.i className="riser" aria-hidden="true" variants={draw('scaleY', 0.25, i * 0.75 - 0.2)} />}
          <motion.div variants={{ hide: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.2 + i * 0.75, ease } } }}>
            <span className="phase">{s.phase}</span>
            <h3><Link href={s.href}>{s.title}</Link></h3>
            <p>{s.adds}</p>
          </motion.div>
        </li>
      ))}
    </motion.ol>
  );
}

// Tick what you need and it says whether one service covers it or the complete journey fits better.
export function Planner({ services }) {
  const [on, setOn] = useState([]);
  const flip = (k) => setOn(on.includes(k) ? on.filter((x) => x !== k) : [...on, k]);
  const picked = services.filter((s) => s.bullets.some((b) => on.includes(b)));
  const all = picked.length >= 3;
  const names = picked.map((s) => s.title);
  const title = !on.length ? 'Nothing ticked yet' : all ? 'Complete University Admissions Journey' : names.join(' and ');
  const text = !on.length
    ? 'Tick anything that sounds useful. You can always change your mind when we talk.'
    : all
      ? `Your choices reach across ${picked.length === 4 ? 'all four' : 'three of the four'} services, so one joined-up plan makes more sense than separate ones.`
      : picked.length === 1
        ? 'This service covers everything you ticked. You can take it on its own.'
        : 'These two services cover everything you ticked. You can take just these.';
  const body = `Hello NexCon,\n\nI would like to talk about: ${title}\n\nWhat I ticked:\n${on.map((x) => `- ${x}`).join('\n')}\n`;
  return (
    <div className="planner">
      <div className="planner-pick">
        {services.map((s) => (
          <fieldset key={s.href}>
            <legend>{s.title}</legend>
            {s.bullets.map((b) => (
              <label key={b}>
                <input type="checkbox" checked={on.includes(b)} onChange={() => flip(b)} />
                <span className="box" aria-hidden="true"><svg viewBox="0 0 24 24"><path pathLength="1" d="M5 12.5l5 5L19.5 7" /></svg></span>
                <span>{b}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="planner-out">
        <div aria-live="polite">
          <span className="planner-kicker">What fits</span>
          <motion.h3 key={title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>{title}</motion.h3>
          <p>{text}</p>
        </div>
        {on.length > 0 && (
          <div className="planner-do">
            <a className="btn light" href={`mailto:${email}?subject=${encodeURIComponent(`Enquiry: ${title}`)}&body=${encodeURIComponent(body)}`}>Email us this list</a>
            {!all && picked.map((s) => <Link key={s.href} className="ul" href={s.href}>Read about {s.title}</Link>)}
          </div>
        )}
      </div>
    </div>
  );
}
