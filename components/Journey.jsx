'use client';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { stages } from './content';
import { ease, FadeUp } from './motion';

export default function Journey() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const s = stages[active];
  return (
    <section id="services" className="journey">
      <div className="wrap">
        <FadeUp><p className="eyebrow">What we do</p><h2>Four stages, one journey.</h2></FadeUp>
        <div className="journey-grid" ref={ref}>
          <aside aria-hidden="true">
            <AnimatePresence mode="wait">
              <motion.div key={s.n} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.4, ease }}>
                <span className="big">{s.n}</span><span className="bigname">{s.name}</span>
              </motion.div>
            </AnimatePresence>
          </aside>
          <div className="rail">
            <motion.i style={{ scaleY: scrollYProgress }} />
            {stages.map((st, i) => (
              <motion.article key={st.n} onViewportEnter={() => setActive(i)} viewport={{ margin: '-45% 0px -45% 0px' }}>
                <FadeUp>
                  <p className="eyebrow">{st.n} — {st.name}</p>
                  <h3>{st.line}</h3>
                  <ul>{st.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </FadeUp>
              </motion.article>
            ))}
          </div>
        </div>
        <FadeUp className="throughout"><span>Supported throughout</span><strong>Confidence &amp; Readiness Coaching</strong></FadeUp>
      </div>
    </section>
  );
}
