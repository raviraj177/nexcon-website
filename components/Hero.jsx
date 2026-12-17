'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ease, Lines, Picture, useCalm } from './motion';

export default function Hero() {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : -70]);
  return (
    <section ref={ref} className="hero wrap">
      <motion.div style={{ y }}>
        <p className="eyebrow">Crafting legacies, elevating careers</p>
        <Lines as="h1" lines={['Explore.', 'Experience.', 'Empower.']} delay={0.15} />
        <motion.div className="hero-foot" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1, ease }}>
          <p>Mentorship, internships and career guidance that take students from self-discovery to application.</p>
          <a className="btn" href="#contact">Get started <b>→</b></a>
          <a className="quiet" href="#services">See how it works</a>
        </motion.div>
      </motion.div>
      <Picture className="wide" tone="a" label="Hero photo: students at work" />
    </section>
  );
}
