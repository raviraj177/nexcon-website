'use client';
import '@fontsource/caveat/500.css';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import Opening, { useOpening } from './Opening';
import StudentRoom from './StudentRoom';

// First the logo opening, then the room comes to life, and the words follow once it has settled.
export default function Hero() {
  const { first, phase, on, setPhase } = useOpening();
  const [words, setWords] = useState(false);
  const speak = useCallback(() => setWords(true), []);

  // Nobody has to sit through the room's opening: scrolling or a key brings the words at once.
  useEffect(() => {
    if (!on || words) return;
    if (window.scrollY > 0) speak();
    window.addEventListener('scroll', speak, { passive: true });
    window.addEventListener('keydown', speak);
    return () => {
      window.removeEventListener('scroll', speak);
      window.removeEventListener('keydown', speak);
    };
  }, [on, words, speak]);

  return (
    <section className={`hero ${words ? '' : 'wait'}`}>
      <Opening phase={phase} setPhase={setPhase} />
      <div className={`hero-cover ${on ? 'off' : ''}`} aria-hidden="true" />
      <div className="wrap">
        <div className="words">
          <h1>Find the<br />career that<br /><em>fits you.</em></h1>
          <p className="lede">Career guidance, mentorship and university strategy for students who want to choose with clarity, not pressure.</p>
          <div className="row">
            <Link href="/contact/" className="btn solid">Book a conversation <span className="arr">→</span></Link>
            <Link href="/services/" className="btn">See how it works</Link>
          </div>
        </div>
      </div>
      <StudentRoom start={on} intro={first} onWords={speak} words={words} />
    </section>
  );
}
