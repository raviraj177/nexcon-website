'use client';
import { motion } from 'framer-motion';
import { easeInOut, useCalm } from './motion';

// Thin line icons for the core values. Each one draws itself in when it scrolls into view.
export const icons = {
  // Clarity first: a lens bringing one point into focus.
  'Clarity first': ['M24 6a18 18 0 1 1 0 36a18 18 0 1 1 0-36', 'M24 15a9 9 0 1 1 0 18a9 9 0 1 1 0-18', 'M24 2v8M24 38v8M2 24h8M38 24h8'],
  // Purpose over prestige: a compass needle pointing its own way.
  'Purpose over prestige': ['M24 4a20 20 0 1 1 0 40a20 20 0 1 1 0-40', 'M31 17l-4.5 9.5L17 31l4.5-9.5z', 'M24 8v3M24 37v3M8 24h3M37 24h3'],
  // Own your path: a winding route that ends at your own flag.
  'Own your path': ['M6 42c9 0 8-9 16-9s7-9 15-9', 'M6 42h0.01M12 41.5h0.01', 'M37 24V6', 'M37 6l9 3.5-9 3.5'],
  // Respect every hour: a clock face.
  'Respect every hour': ['M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38', 'M24 13v11l7 5', 'M24 8v2M24 38v2M8 24h2M38 24h2'],
  // Grow daily: a sprout rising from a line.
  'Grow daily': ['M6 42h36', 'M24 42V20', 'M24 26c0-8-6-12-13-12 0 8 6 12 13 12z', 'M24 20c0-7 5-11 12-11 0 7-5 11-12 11z'],
  // Internships page.
  // Pathways: a globe of learning, and a target reached.
  'Skillsphere program': ['M24 4a20 20 0 1 1 0 40a20 20 0 1 1 0-40', 'M4 24h40', 'M24 4c-9 6-9 34 0 40', 'M24 4c9 6 9 34 0 40', 'M8 13h32M8 35h32'],
  'Internship placement support': ['M22 6a18 18 0 1 1 0 36a18 18 0 1 1 0-36', 'M22 15a9 9 0 1 1 0 18a9 9 0 1 1 0-18', 'M22 24L42 4', 'M35 4h7v7'],
  // How it works: a form under a lens, a resume, a network, a certificate.
  'Discover your path': ['M9 5h20l7 7v31H9z', 'M29 5v7h7', 'M15 17h12M15 24h14M15 31h8', 'M31 29a6 6 0 1 1 0 12a6 6 0 1 1 0-12', 'M35.5 39.5L41 45'],
  'Build your profile': ['M10 4h28v40H10z', 'M24 11a5 5 0 1 1 0 10a5 5 0 1 1 0-10', 'M16 30c1.5-4 4.5-6 8-6s6.5 2 8 6', 'M16 36h16'],
  'Explore opportunities': ['M19 24a5 5 0 1 1 10 0a5 5 0 1 1-10 0', 'M5 9a3 3 0 1 1 6 0a3 3 0 1 1-6 0', 'M37 9a3 3 0 1 1 6 0a3 3 0 1 1-6 0', 'M21 42a3 3 0 1 1 6 0a3 3 0 1 1-6 0', 'M10.5 11.5l9.5 9M37.5 11.5l-9.5 9M24 29v10'],
  'Intern, learn and grow': ['M24 3a12 12 0 1 1 0 24a12 12 0 1 1 0-24', 'M18.5 15l4 4 7.5-7.5', 'M17 24.5l-5 17.5 6-3 4 6 2.5-9', 'M31 24.5l5 17.5-6-3-4 6-2.5-9'],
  // Why choose: two roads from one start, a briefcase, a guided journey end to end.
  'Dual-track': ['M24 44V28', 'M24 28C24 18 12 19 12 7', 'M24 28C24 18 36 19 36 7', 'M7.5 11.5L12 7l4.5 4.5', 'M31.5 11.5L36 7l4.5 4.5'],
  'Real experience': ['M5 15h38v26H5z', 'M17 15V9h14v6', 'M5 26h38', 'M21 23h6v6h-6z'],
  // The four core services.
  radar: ['M24 4l19 14-7.3 22.5H12.3L5 18z', 'M24 14l10 7.3-3.8 11.7H17.8L14 21.3z', 'M24 24V4M24 24l19-6M24 24l11.7 16.5M24 24L12.3 40.5M24 24L5 18'],
  puzzle: ['M6 16h11a5 5 0 1 1 9 0h8v9a5 5 0 1 1 0 9v8H6z'],
  heart: ['M24 41L8 25a9.5 9.5 0 0 1 16-11a9.5 9.5 0 0 1 16 11z', 'M14 25h6l3-6 4 11 2.5-5H34'],
  person: ['M24 5a9 9 0 1 1 0 18a9 9 0 1 1 0-18', 'M7 43c1.5-9.5 8-15 17-15s15.5 5.5 17 15'],
  signpost: ['M24 4v40', 'M8 9h26l6 5.5-6 5.5H8z', 'M40 24H14l-6 5.5 6 5.5h26z'],
  chats: ['M5 7h26v18H17l-7 6v-6H5z', 'M36 17h7v18h-5v6l-7-6H20v-4', 'M12 14h12M12 19h8'],
  flask: ['M18 4h12', 'M20 4v14L7 40c-1 2 0 4 3 4h28c3 0 4-2 3-4L28 18V4', 'M13 31h22'],
  pen: ['M34 6l8 8-25 25-11 3 3-11z', 'M29 11l8 8', 'M24 43h18'],
  speech: ['M24 6a8 8 0 0 1 8 8v8a8 8 0 1 1-16 0v-8a8 8 0 0 1 8-8', 'M9 21c0 9 6 15 15 15s15-6 15-15', 'M24 36v7M16 43h16'],
  screen: ['M4 7h40v26H4z', 'M24 33v5M15 44l9-6 9 6', 'M12 26l7-8 6 5 10-10'],
  spark: ['M22 6c1.5 10 5 14 15 16-10 2-13.5 6-15 16-1.5-10-5-14-15-16 10-2 13.5-6 15-16z', 'M38 32c.7 4 2 5.5 6 6-4 .7-5.3 2-6 6-.7-4-2-5.3-6-6 4-.5 5.3-2 6-6z', 'M39 5v8M35 9h8'],
  cap: ['M2 18L24 8l22 10-22 10z', 'M11 22v11c7 6 19 6 26 0V22', 'M46 18v13'],
  list: ['M6 11l3 3 6-6M6 25l3 3 6-6M6 39l3 3 6-6', 'M21 11h21M21 25h21M21 39h21'],
  sheet: ['M8 5h24v38H8z', 'M14 14h4v4h-4zM14 24h4v4h-4zM14 34h4', 'M22 16h5M22 26h5', 'M42 12v22l-3 6-3-6V12z'],
  sun: ['M24 14a10 10 0 1 1 0 20a10 10 0 1 1 0-20', 'M24 3v5M24 40v5M3 24h5M40 24h5M9 9l3.5 3.5M35.5 35.5L39 39M39 9l-3.5 3.5M12.5 35.5L9 39'],
  Tick: ['M12 25l8 8 16-17'],
  'End-to-end support': ['M24 3a21 21 0 1 1 0 42a21 21 0 1 1 0-42', 'M11 33a3 3 0 1 1 6 0a3 3 0 1 1-6 0', 'M31 15a3 3 0 1 1 6 0a3 3 0 1 1-6 0', 'M17 31c6-1 4-8 9-10s3-5 5-5.5'],
  // Youth opportunities page.
  // Impact: people joined around a heart; a portfolio folder; a ribbon star.
  'Community Impact': ['M24 6a5 5 0 1 1 0 10a5 5 0 1 1 0-10', 'M8 14a4 4 0 1 1 0 8a4 4 0 1 1 0-8', 'M40 14a4 4 0 1 1 0 8a4 4 0 1 1 0-8', 'M15 34c1-7 5-11 9-11s8 4 9 11', 'M2 33c.8-4.5 3-7 6-7s4.5 1.5 5.5 3.5', 'M46 33c-.8-4.5-3-7-6-7s-4.5 1.5-5.5 3.5', 'M24 44l-6-6a3.5 3.5 0 0 1 6-3.5a3.5 3.5 0 0 1 6 3.5z'],
  'Build Your Portfolio': ['M4 14h14l4 5h22v23H4z', 'M4 14V9h12l4 5', 'M14 33l6-6 5 4 9-9', 'M28 22h6v6'],
  'Featured Programs': ['M24 4l5.5 11.2 12.3 1.8-8.9 8.7 2.1 12.3L24 32.2l-11 5.8 2.1-12.3-8.9-8.7 12.3-1.8z'],
  // Eligibility: a checklist, a paper plane, a price tag.
  'Clear Guidelines': ['M10 6h28v38H10z', 'M18 3h12v6H18z', 'M16 18l2.5 2.5L23 16', 'M27 18h6', 'M16 28l2.5 2.5L23 26', 'M27 28h6', 'M16 37h17'],
  'Apply with Confidence': ['M44 4L4 21l15 6 6 15z', 'M44 4L19 27', 'M19 27v10l6-5'],
  Pricing: ['M6 24V6h18l20 20-18 18z', 'M15 11a4 4 0 1 1 0 8a4 4 0 1 1 0-8', 'M22 30l8-8M25 33l8-8'],
};

export default function ValueIcon({ name }) {
  const calm = useCalm();
  const paths = icons[name] || [];
  return (
    <motion.svg className="value-icon" viewBox="0 0 48 48" aria-hidden="true" initial="hide" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }}>
      {paths.map((d, i) => (
        <motion.path key={i} d={d}
          variants={{ hide: { pathLength: calm ? 1 : 0, opacity: calm ? 1 : 0 }, show: { pathLength: 1, opacity: 1 } }}
          transition={{ duration: 1.4, delay: 0.15 + i * 0.18, ease: easeInOut }} />
      ))}
    </motion.svg>
  );
}
