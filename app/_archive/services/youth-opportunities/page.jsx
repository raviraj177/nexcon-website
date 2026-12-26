import Link from 'next/link';
import { servicePages, youth as d } from '../../content';
import { WhyBoxes } from '../../../../components/Internships';
import { Lines, Reveal } from '../../../../components/motion';
import { photo } from '../../../../components/photos';
import ServiceHero from '../../../../components/ServiceHero';
import Slides from '../../../../components/Slides';
import PhotoStrip from '../../../../components/PhotoStrip';

export const metadata = { title: 'Youth opportunities' };

// "Youth Impact Opportunities" set over two lines, last word in the accent.
const twoLines = (t) => [t.split(' ').slice(0, -1).join(' '), <em key="e">{t.split(' ').at(-1)}</em>];

export default function YouthOpportunities() {
  const others = servicePages.filter(([, h]) => h !== '/old/services/youth-opportunities/');
  const photos = d.udaanPhotos.map((name) => ({ name, title: 'Udaan', src: photo('youth-opportunities', name) }));
  return (
    <>
      <ServiceHero tone="clay" src={photo('heroes', 'youth-opportunities')}
        lines={['Youth', <em key="e">opportunities</em>]} />

      {/* Youth Impact Opportunities */}
      <section className="pad why-wrap impact">
        <div className="wrap">
          <Lines lines={twoLines(d.impactTitle)} />
          <Slides items={d.impact} label={d.impactTitle} />
        </div>
      </section>

      {/* Young Diplomats Program */}
      <section className="pad journey-dark diplomats">
        <div className="wrap">
          <div className="split top">
            <div className="sticky">
              <Reveal className="label">NexCon x Kalpataru</Reveal>
              <Lines lines={['Young Diplomats', <em key="e">Program</em>]} />
            </div>
            <div className="diplomats-body">
              {d.diplomats.map((p, i) => <Reveal as="p" key={i} delay={i * 0.12}>{p}</Reveal>)}
            </div>
          </div>
          <ul className="facts">
            {d.facts.map(([n, t], i) => (
              <Reveal as="li" key={t} delay={i * 0.1}><b>{n}</b><span>{t}</span></Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Udaan */}
      <section className="pad udaan">
        <div className="wrap split top">
          <Lines lines={[<em key="e">{d.udaanTitle}</em>]} />
          <Reveal as="p" delay={0.15} className="udaan-text">{d.udaan}</Reveal>
        </div>
        <Reveal delay={0.2}><PhotoStrip label="Udaan workshop photos" photos={photos} /></Reveal>
      </section>

      {/* Eligibility & Compliance */}
      <section className="pad flush why-wrap">
        <div className="wrap">
          <Lines lines={twoLines(d.eligibilityTitle)} />
          <WhyBoxes items={d.eligibility} />
        </div>
      </section>

      <section className="pad flush">
        <div className="wrap">
          <Reveal className="label">More programs</Reveal>
          <div className="program-links">
            {others.map(([t, h]) => <Reveal key={h}><Link href={h}><span>{t}</span><b>→</b></Link></Reveal>)}
          </div>
        </div>
      </section>
    </>
  );
}
