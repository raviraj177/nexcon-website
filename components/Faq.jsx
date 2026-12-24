'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { nx } from './brand';
import { ease } from './motion';

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, paras, list], i) => {
        const on = open === i;
        return (
          <div key={q} className={`qa ${on ? 'on' : ''}`}>
            <button aria-expanded={on} aria-controls={`a${i}`} id={`q${i}`} onClick={() => setOpen(on ? -1 : i)}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <span className="q">{nx(q)}</span>
              <span className="pm" aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className="a"
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease }}>
                  <div>
                    {paras.map((p) => <p key={p}>{nx(p)}</p>)}
                    {list && <ul>{list.map((x) => <li key={x}>{nx(x)}</li>)}</ul>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
