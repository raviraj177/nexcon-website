'use client';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { field } from './content';

// The compass section on About us. The navigation triangle pops in, the inner circle and then the
// bigger outer circle grow out of the centre spinning opposite ways, and once they have settled the
// lines, icons and words come out from the compass. All timing is in globals.css under .field, which
// also holds the finished picture for reduced motion.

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

function CompassArt() {
  return (
    <div className="compass" aria-hidden="true">
      <i className="cmp-shadow" />
      <Layer name="cmp-bezel">
        <circle r="167.5" fill="none" stroke="#c6d3c6" strokeWidth="10" />
        <circle r="150" fill="none" stroke="#f3f1e7" strokeWidth="26" />
        <g fill="none" stroke="#8fa195" strokeWidth="1.3">
          <circle r="172.5" /><circle r="162.5" /><circle r="138" />
        </g>
        {turns(4).map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <circle cy="-150.5" r="4" fill="#b9c6ba" />
            <path d="M16.8 -149.6A150.5 150.5 0 0 1 149.6 -16.8" fill="none" stroke="#c3cdc2" />
          </g>
        ))}
      </Layer>
      <Layer name="cmp-dial">
        <clipPath id="cmp-clip"><circle r="137" /></clipPath>
        <circle r="137.5" fill="#faf8f1" stroke="#8fa195" strokeWidth="1.3" />
        <g clipPath="url(#cmp-clip)" fill="none" stroke="#cfd3c8" strokeWidth=".8">
          {contours.map((d, i) => <path key={d} d={d} strokeDasharray={i % 8 === 7 ? '4 3' : undefined} />)}
        </g>
        <g stroke="#8fa195">
          {turns(72).map((a) => (
            <path key={a} transform={`rotate(${a})`} strokeWidth={a % 30 ? 0.9 : 1.8} d={a % 90 === 0 ? 'M0-137V-124' : a % 30 === 0 ? 'M0-132V-121' : 'M0-132V-126'} />
          ))}
        </g>
      </Layer>
      <Layer name="cmp-hub">
        <circle r="68.5" fill="none" stroke="#c6d3c6" strokeWidth="9" />
        <circle r="64" fill="#faf8f1" />
        <g fill="none" stroke="#7f9488" strokeWidth="1.3"><circle r="73" /><circle r="64" /></g>
        <circle r="42" fill="#fcfaf4" stroke="#b9c6ba" />
        {turns(4).map((a) => (
          <g key={a} transform={`rotate(${a})`} strokeLinejoin="round">
            <path d="M0-104L-10-63.2Q-5-64.2 0-64Z" fill="#dfe6da" />
            <path d="M0-104L10-63.2Q5-64.2 0-64Z" fill="#adbfb1" />
            <path d="M0-104L-10-63.2Q0-65 10-63.2Z" fill="none" stroke="#7f9488" strokeWidth="1.2" />
            <path d="M0-43V-55" stroke="#b9c6ba" />
            <path d="M0-66V-86" transform="rotate(45)" stroke="#7f9488" strokeWidth="1.2" />
            <path d="M0-47V-55" transform="rotate(45)" stroke="#b9c6ba" />
          </g>
        ))}
      </Layer>
      <Layer name="cmp-needle">
        <radialGradient id="cmp-glow"><stop offset=".25" stopColor="#d97a3c" stopOpacity=".38" /><stop offset="1" stopColor="#d97a3c" stopOpacity="0" /></radialGradient>
        <circle className="cmp-glow" r="40" fill="url(#cmp-glow)" />
        <g strokeLinejoin="round">
          <path d="M23-24L-28-1L-7 6L1 28Z" fill="#fff" stroke="#fff" strokeWidth="7" />
          <path d="M23-24L-28-1L-7 6Z" fill="#d5ddd1" />
          <path d="M23-24L-7 6L1 28Z" fill="#8ba497" />
          <path d="M23-24L-28-1L-7 6L1 28Z" fill="none" stroke="#5f7a6d" strokeWidth="1.6" />
        </g>
      </Layer>
      <Layer name="cmp-book">
        <g transform="translate(-124 107) rotate(-18)" stroke="#2f4d41" strokeWidth="1.6" strokeLinejoin="round">
          <rect x="-28" y="-36" width="62" height="76" rx="5" fill="#6f8f80" />
          <rect x="-20" y="-36" width="51" height="72" rx="3" fill="#e9e5d6" />
          <path d="M-20-36H24a4 4 0 0 1 4 4V16L12 33H-20Z" fill="#faf7ec" />
          <path d="M28 16L12 33q2-10 0-15q8 2 16-2Z" fill="#e2d6bd" />
          <path d="M-12-22H18M-12-14H18M-12-6H18M-12 2H18M-12 10H4" stroke="#b4b9aa" strokeWidth="1.2" />
        </g>
      </Layer>
      <Layer name="cmp-tag">
        <g transform="translate(106 121) rotate(8)">
          <rect x="-50" y="-17" width="102" height="38" rx="4" fill="#fffefa" stroke="#cdd2c6" />
          <text x="-42" y="-1" fontWeight="700">FIELD LOG:</text>
          <text x="-42" y="13">UNI ADMISSIONS</text>
          <path d="M27 2V-18a5 5 0 0 1 10 0V-1a3.4 3.4 0 0 1-6.8 0V-14" fill="none" stroke="#5f7a6d" strokeWidth="1.7" strokeLinecap="round" transform="rotate(12 32 -10)" />
        </g>
      </Layer>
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

// Lines from the compass out to each icon, drawn on the same grid as the four rows beside it.
const lines = [
  [73, 81, 25, 47, 0], [52, 148, 27, 141, 0], [56, 223, 28, 235, 0], [66, 295, 27, 329, 0],
  [401, 81, 449, 47, 474], [422, 148, 447, 141, 474], [418, 223, 446, 235, 474], [408, 295, 447, 329, 474],
];

function Way({ way, n, row }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.4 }); // phones only: each one waits until you reach it
  return (
    <li ref={ref} className={`way${seen ? ' in' : ''}`} style={{ '--i': row }}>
      <span className="way-icon" aria-hidden="true"><svg viewBox="0 0 48 48">{icons[way.icon]}</svg></span>
      <div className="way-text">
        <h4><span>{String(n).padStart(2, '0')} /</span> {way.title}</h4>
        <p>{way.text}</p>
      </div>
    </li>
  );
}

export default function Compass() {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.55 });
  return (
    <section className={`pad flush field${seen ? ' on' : ''}`}>
      <div className="wrap">
        <div className="field-head">
          <h2>
            <span className="mask"><span>{field.title[0]}</span></span>{' '}
            <span className="mask"><span>{field.title[1]} <em>{field.title[2]}</em></span></span>
          </h2>
          <p>{field.text}</p>
        </div>
        <div className="field-map">
          <div ref={ref} className="field-stage">
            <svg className="field-lines" viewBox="0 0 474 376" aria-hidden="true">
              {lines.map(([x, y, bx, by, ex], i) => (
                <g key={i} style={{ '--i': i % 4 }}>
                  <path pathLength="1" d={`M${x} ${y}L${bx} ${by}H${ex}`} />
                  <circle cx={x} cy={y} r="3.6" />
                </g>
              ))}
            </svg>
            <CompassArt />
          </div>
          {field.sides.map((side, s) => (
            <div key={side.title} className={`ways${s ? ' right' : ' left'}`}>
              <h3>{side.title}</h3>
              <ol start={s * 4 + 1}>
                {side.ways.map((way, i) => <Way key={way.title} way={way} n={s * 4 + i + 1} row={i} />)}
              </ol>
            </div>
          ))}
        </div>
        <p className="field-result"><b>{field.result[0]}</b> {field.result[1]}</p>
      </div>
    </section>
  );
}
