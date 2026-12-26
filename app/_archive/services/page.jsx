import Link from 'next/link';
import { Cta, PageHero } from '../../../components/Blocks';
import { servicesIntro, stages } from '../../../components/content';
import { servicePages, services } from '../content';
import { Lines, Picture, Reveal } from '../../../components/motion';
import { photo } from '../../../components/photos';
import ServiceArt from '../../../components/ServiceArt';

export const metadata = { title: 'Services' };

// Tones laid out so no two neighbours in a row or column share one.
const tones = ['navy', 'sand', 'clay', 'clay', 'navy', 'sand', 'sand', 'clay', 'navy'];

export default function Services() {
  return (
    <>
      <PageHero label={servicesIntro.label}
        lines={['We don’t just tell you', 'what to do, we', <><em>PLAN</em> it with you</>]}
        lede={servicesIntro.text} />

      <section className="pad flush svc-wrap">
        <div className="wrap">
          <div className="svc-head">
            <Reveal className="label">Nine ways we help</Reveal>
          </div>
          <ol className="svc-grid">
            {services.map((s, i) => (
              <Reveal as="li" key={s.photo} delay={(i % 3) * 0.12} className="svc">
                <Picture tone={tones[i]} src={photo('services', s.photo)} alt={s.title}
                  art={<ServiceArt name={s.art} />} drift={4} />
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.href ? <Link href={s.href} className="svc-link">{s.title} <span className="arr" aria-hidden="true">→</span></Link> : s.title}</h3>
                <p className="who">{s.who}</p>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="journey-dark pad">
        <div className="wrap">
          <div className="head-row">
            <div>
              <Reveal className="label">How the journey runs</Reveal>
              <Lines lines={['Four stages,', <em key="e">one plan.</em>]} />
            </div>
            <Reveal as="p" delay={0.1} className="body">Every service above sits inside one of four stages, with life coaching alongside the whole way.</Reveal>
          </div>
          <ol className="how">
            {stages.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 0.1}>
                <span className="no">{s.n}</span>
                <h3>{s.name}</h3>
                <p>{s.line}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="pad">
        <div className="wrap">
          <Reveal className="label">Explore programs</Reveal>
          <div className="program-links">
            {servicePages.map(([t, h], i) => (
              <Reveal key={h} delay={i * 0.08}><Link href={h}><span>{t}</span><b>→</b></Link></Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta title={['Not sure where', <>to <em>begin?</em></>]} text="Most families start with a single conversation. We’ll tell you honestly which stage fits." />
    </>
  );
}
