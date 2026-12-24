'use client';
import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Lines, useMedia } from './motion';
import { countries } from './worldShapes';

const LIFT = 6; // how far a country rises, in map units
const LAYERS = [0, 1, 2, 3, 4, 5, 6, 7]; // stacked copies that form the raised country's side
const STEP = 0.42; // seconds between one pin and the next
const POINT = 1.5; // height of a pin's face above its point, in face radii

// Where each pin points on the raised map: `wide` on desktop, `small` on phones. Neighbouring
// cities are nudged apart from their real spots so upright pins never cover each other's face.
const pins = [
  { id: 'peer1', country: 'australia', wide: [872, 420], small: [866, 420] },
  { id: 'peer2', country: 'singapore', wide: [778, 308], small: [786, 308] },
  { id: 'peer3', country: 'singapore', wide: [738, 306], small: [730, 306] },
  { id: 'peer4', country: 'us', wide: [274, 184], small: [234, 172] },
  { id: 'peer5', country: 'uk', wide: [457, 118], small: [453, 108] },
  { id: 'peer6', country: 'us', wide: [189, 188], small: [166, 172] },
  { id: 'peer7', country: 'us', wide: [139, 212], small: [132, 214] },
  { id: 'peer8', country: 'india', wide: [685, 274], small: [682, 272] },
  { id: 'peer9', country: 'us', wide: [230, 191], small: [200, 214] },
  { id: 'peer10', country: 'ireland', wide: [434, 150], small: [425, 151] },
  { id: 'peer11', country: 'us', wide: [254, 222], small: [268, 212] },
  { id: 'founder', country: 'uk', wide: [474, 160], small: [479, 160] },
];

// Every pin has a link, and each one crosses to another part of the world. The number bends the line.
const links = [
  ['peer7', 'founder', -0.24], ['peer6', 'peer8', -0.2], ['peer9', 'peer10', 0.2],
  ['peer4', 'peer3', 0.16], ['peer11', 'peer1', 0.2], ['peer5', 'peer8', -0.24],
  ['founder', 'peer2', 0.2],
];

function arc([a, b, bend], size) {
  const [[x1, y1], [x2, y2]] = [a, b].map((id) => pins.find((p) => p.id === id)[size]);
  const cx = (x1 + x2) / 2 - (y2 - y1) * bend;
  const cy = (y1 + y2) / 2 + (x2 - x1) * bend;
  return `M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

// An upright map pin: a circle of radius r with straight sides down to its point at 0,0.
function pinPath(r) {
  const y = -r * (POINT - 1 / POINT);
  const x = r * Math.sqrt(1 - 1 / POINT ** 2);
  return `M0 0L${-x.toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 1 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`;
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
  const size = small ? 'small' : 'wide';
  const r = small ? 29 : 19;
  const face = r - (small ? 3.2 : 2.2);

  return (
    <section className={`peers${turn ? ' on' : ''}`} aria-label="Peer Advisory Network">
      <div className="wrap peers-title"><Lines lines={['Peer', 'Advisory', 'Network']} /></div>
      <div ref={ref} className="peers-map">
        <svg viewBox={small ? '0 0 815 490' : '0 0 1000 505'} role="img"
          aria-label="World map with photos of NexCon’s peer advisors in Los Angeles, Chicago, Lafayette, Boston, Dublin, Coventry, Bangalore, Singapore and Melbourne, and founder Vedika Agarwal in London, joined by lines.">
          <g transform={small ? 'translate(-94 0)' : undefined}>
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
              {links.map((l, i) => <path key={i} d={arc(l, size)} pathLength="1" style={{ '--d': `${linksAt + i * 0.22}s` }} />)}
            </g>

            {pins.map((p, i) => (
              <g key={p.id} transform={`translate(${p[size]})`} style={{ '--d': `${when(i)}s` }}>
                <circle className="pin-ring" r={small ? 16 : 10} />
                <g className="peer-pin">
                  <path d={pinPath(r)} />
                  <clipPath id={`face-${p.id}`}><circle cy={-r * POINT} r={face} /></clipPath>
                  <image href={`/images/peers/${p.id}.jpg`} x={-face} y={-r * POINT - face} width={face * 2} height={face * 2} clipPath={`url(#face-${p.id})`} />
                  <circle className="pin-tint" cy={-r * POINT} r={face + 0.3} />
                </g>
              </g>
            ))}

            {pins.map((p, i) => (
              <g key={p.id} transform={`translate(${p[size]})`} style={{ '--d': `${when(i)}s` }}>
                <circle className="pin-dot" r={small ? 5 : 3.4} />
              </g>
            ))}
          </g>
        </svg>
      </div>
    </section>
  );
}
