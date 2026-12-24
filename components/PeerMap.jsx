'use client';
import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Lines, useMedia } from './motion';
import { countries } from './worldShapes';

const LIFT = 6; // how far a country rises, in map units
const LAYERS = [0, 1, 2, 3, 4, 5, 6, 7]; // stacked copies that form the raised country's side
const STEP = 0.42; // seconds between one pin and the next
const TILT = 50; // where the pin's round head turns into its point, in degrees

// Where each pin points, on the 1000 x 505 map.
const cities = {
  la: [141, 217.6], chicago: [226, 192.4], lafayette: [228.1, 197.2], boston: [272.1, 190.8],
  dublin: [452.1, 151.8], coventry: [465.3, 155.3], london: [469.1, 158.7],
  bangalore: [685, 279.7], singapore: [757.8, 312.2], melbourne: [872.1, 426.2],
};

// `wide` and `small` are where the face sits on desktop and phones. Neighbouring cities fan
// out so no face is covered, while every point stays on its real city.
const pins = [
  { id: 'peer1', city: 'melbourne', country: 'australia', wide: [872, 374], small: [876, 340] },
  { id: 'peer2', city: 'singapore', country: 'singapore', wide: [785, 262], small: [842, 246] },
  { id: 'peer3', city: 'singapore', country: 'singapore', wide: [736, 260], small: [756, 222] },
  { id: 'peer4', city: 'boston', country: 'us', wide: [282, 138], small: [326, 106] },
  { id: 'peer5', city: 'coventry', country: 'uk', wide: [458, 98], small: [520, 58] },
  { id: 'peer6', city: 'chicago', country: 'us', wide: [186, 142], small: [156, 92] },
  { id: 'peer7', city: 'la', country: 'us', wide: [128, 172], small: [102, 147] },
  { id: 'peer8', city: 'bangalore', country: 'india', wide: [684, 228], small: [670, 200] },
  { id: 'peer9', city: 'lafayette', country: 'us', wide: [233, 128], small: [241, 66] },
  { id: 'peer10', city: 'dublin', country: 'ireland', wide: [404, 122], small: [430, 68] },
  { id: 'peer11', city: 'boston', country: 'us', wide: [324, 160], small: [358, 188] },
  { id: 'founder', city: 'london', country: 'uk', wide: [512, 122], small: [570, 134] },
];

// Every peer has a link, and each one crosses to another part of the world. The number bends the line.
const links = [
  ['la', 'london', -0.24], ['chicago', 'bangalore', -0.2], ['lafayette', 'dublin', 0.2],
  ['boston', 'singapore', 0.16], ['boston', 'melbourne', 0.2], ['coventry', 'bangalore', -0.24],
  ['london', 'singapore', 0.2],
];

const tip = (city) => [cities[city][0], cities[city][1] - LIFT];

function arc([a, b, bend]) {
  const [x1, y1] = tip(a);
  const [x2, y2] = tip(b);
  const cx = (x1 + x2) / 2 - (y2 - y1) * bend;
  const cy = (y1 + y2) / 2 + (x2 - x1) * bend;
  return `M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

// A map pin whose point is at 0,0 and whose head is a circle of radius r around x,y.
function pinPath(x, y, r) {
  const d = Math.hypot(x, y);
  const axis = Math.atan2(-y, -x);
  const a = Math.min((TILT * Math.PI) / 180, Math.acos(r / d));
  const at = (angle, len) => `${(x + Math.cos(angle) * len).toFixed(2)} ${(y + Math.sin(angle) * len).toFixed(2)}`;
  const neck = at(axis, r / Math.cos(a));
  return `M0 0Q${neck} ${at(axis + a, r)}A${r} ${r} 0 1 1 ${at(axis - a, r)}Q${neck} 0 0Z`;
}

function shuffled(n) {
  const list = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// An empty map. Pins pop up in a new random order on each visit, each one lifting its country,
// and the links are drawn once everyone is there. The CSS holds the finished map for reduced motion.
export default function PeerMap() {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const small = useMedia('(max-width:700px)');
  const [turn, setTurn] = useState(null); // turn[i] is when pin i appears
  useEffect(() => { if (seen) setTurn(shuffled(pins.length)); }, [seen]);

  const when = (i) => 0.5 + (turn ? turn[i] : i) * STEP;
  const lifted = (country) => Math.min(...pins.map((p, i) => (p.country === country ? when(i) : Infinity)));
  const linksAt = 0.5 + pins.length * STEP + 0.5;
  const r = small ? 40 : 22;

  return (
    <section className={`peers${turn ? ' on' : ''}`} aria-label="Peer Advisory Network">
      <div className="wrap peers-title"><Lines lines={['Peer', 'Advisory', 'Network']} /></div>
      <div ref={ref} className="peers-map">
        <svg viewBox={small ? '0 0 880 490' : '0 0 1000 505'} role="img"
          aria-label="World map with photos of NexCon’s peer advisors in Los Angeles, Chicago, Lafayette, Boston, Dublin, Coventry, Bangalore, Singapore and Melbourne, and founder Vedika Agarwal in London, joined by lines.">
          <g transform={small ? 'translate(-55 0)' : undefined}>
            <image href="/images/home/world.svg" width="1000" height="505" />

            {Object.entries(countries).map(([name, d]) => (
              <g key={name} className="land" style={{ '--d': `${lifted(name)}s` }}>
                <defs><path id={`land-${name}`} d={d} /></defs>
                <use href={`#land-${name}`} className="land-shadow" />
                {LAYERS.map((n) => <use key={n} href={`#land-${name}`} className="land-side" style={{ '--y': `${(-LIFT * n) / LAYERS.length}px` }} />)}
                <use href={`#land-${name}`} className="land-top" style={{ '--y': `${-LIFT}px` }} />
              </g>
            ))}

            <g className="peer-links">
              {links.map((l, i) => <path key={i} d={arc(l)} pathLength="1" style={{ '--d': `${linksAt + i * 0.22}s` }} />)}
            </g>

            {pins.map((p, i) => {
              const [x, y] = tip(p.city);
              const [hx, hy] = small ? p.small : p.wide;
              const dx = hx - x;
              const dy = hy - y;
              const face = r - (small ? 4.5 : 2.6);
              return (
                <g key={p.id} transform={`translate(${x} ${y})`} style={{ '--d': `${when(i)}s` }}>
                  <circle className="pin-ring" r={small ? 16 : 10} />
                  <g className="peer-pin">
                    <path d={pinPath(dx, dy, r)} />
                    <clipPath id={`face-${p.id}`}><circle cx={dx} cy={dy} r={face} /></clipPath>
                    <image href={`/images/peers/${p.id}.jpg`} x={dx - face} y={dy - face} width={face * 2} height={face * 2} clipPath={`url(#face-${p.id})`} />
                    <circle className="pin-tint" cx={dx} cy={dy} r={face + 0.3} />
                  </g>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </section>
  );
}
