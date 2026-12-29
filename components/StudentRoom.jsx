'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

// The first screen's room. It is a real 3D scene (components/room/), loaded only on the home page.
// start: the logo opening has finished, so the room may begin.
// intro: play the room's own opening first (lamp, laptop, pen, campus), then call onWords.
const SPOTS = [
  ['essay', 'Write the essay again'],
  ['laptop', 'Send the application'],
  ['hat', 'Toss the scholar hat'],
  ['books', 'Take the next book from the pile'],
  ['campus', 'Show the next campus'],
];
const FONTS = ['64px "Instrument Serif"', '500 58px Caveat', '600 38px "Manrope Variable"']; // written on things in the room
const LATE = 9000; // ms before the words appear anyway, on a slow connection

export default function StudentRoom({ start, intro, onWords, words }) {
  const host = useRef(null);
  const stage = useRef(null);
  const spots = useRef({});
  const room = useRef(null);
  const [state, setState] = useState('loading'); // loading, ready (room on screen), live (can be pressed), still (3D not possible)
  const [paused, setPaused] = useState(false);
  const [calm, setCalm] = useState(false);
  const [book, setBook] = useState(null);
  const [shown, setShown] = useState(null); // the last book, so its card keeps its text while it fades
  const [say, setSay] = useState('');

  // The code and the first pictures arrive while the logo opening plays.
  useEffect(() => {
    import('./room/room').then((m) => host.current && m.preload(host.current), () => {});
  }, []);

  useEffect(() => {
    if (!start) return;
    let gone = false;
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    setCalm(still);
    const late = setTimeout(onWords, LATE);
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    stage.current.append(canvas);

    (async () => {
      try {
        const { mountRoom } = await import('./room/room');
        await Promise.race([Promise.all(FONTS.map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 2500))]);
        if (gone) return;
        const made = await mountRoom(host.current, {
          canvas, hotspots: { ...spots.current }, calm: still, intro,
          onSay: setSay,
          onReady: () => { if (!gone) { onWords(); setState('live'); } },
          onBook: (b) => { setBook(b); if (b) setShown(b); },
        });
        if (gone) { made.destroy(); return; }
        room.current = made;
        setState((s) => (s === 'live' ? s : 'ready'));
        if (/[?&](step|full)\b/.test(window.location.search)) window.nexconRoom = made; // for automated checks
      } catch (e) {
        if (gone) return;
        console.error(e);
        setState('still');
        onWords();
      }
    })();

    return () => {
      gone = true;
      clearTimeout(late);
      room.current?.destroy();
      room.current = null;
      canvas.remove();
    };
  }, [start, intro, onWords]);

  // The wall behind the words dims as soon as they are there, also when the visitor skipped ahead.
  useEffect(() => { if (words) room.current?.quiet(); }, [words, state]);

  const pause = useCallback((p) => { setPaused(p); room.current?.pause(p); }, []);
  // Asking for the essay again sets a paused room moving.
  useEffect(() => {
    const el = host.current;
    const resume = () => pause(false);
    el.addEventListener('room:resume', resume);
    return () => el.removeEventListener('room:resume', resume);
  }, [pause]);

  const shut = useCallback(() => { spots.current.books?.focus({ preventScroll: true }); room.current?.book(null); }, []);
  useEffect(() => {
    if (!book) return;
    const esc = (e) => e.key === 'Escape' && shut();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [book, shut]);

  return (
    <>
      <div ref={host} className={`desk ${state} ${book ? 'reading' : ''}`} role="group" aria-label="A student’s room at night that you can explore">
        {state === 'still' && <img src="/images/room/room-still.webp" alt="A student’s desk at night with a lamp, a soft board, an essay, a laptop, books, a scholar hat, a model of a campus, and city lights outside the window" />}
        <div ref={stage} className="desk-stage" />
        {SPOTS.map(([name, label]) => (
          <button key={name} ref={(el) => { spots.current[name] = el; }} className="spot" type="button" data-name={name} aria-label={label}><i /></button>
        ))}
        {!calm && (
          <button type="button" className="room-pause" aria-label="Pause the movement" aria-pressed={paused} onClick={() => pause(!paused)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d={paused ? 'M4 2l10 6-10 6z' : 'M3 2h3.4v12H3zM9.6 2H13v12H9.6z'} /></svg>
          </button>
        )}
        <p className="room-say" role="status">{say}</p>
      </div>
      <div className={`room-book ${book ? 'on' : ''}`}>
        {shown && (
          <>
            <h2>{shown.title}</h2>
            <p>{shown.author}</p>
            {shown.link && <a href={shown.link} target="_blank" rel="noopener noreferrer">{shown.shop} ↗</a>}
          </>
        )}
        <button type="button" aria-label="Put the book back" onClick={shut}>×</button>
      </div>
    </>
  );
}
