import Link from 'next/link';
import { Cta, PageHero } from '../../components/Blocks';
import { servicePages, stages, throughout } from '../../components/content';
import { Lines, Picture, Reveal } from '../../components/motion';

export const metadata = { title: 'Services' };
const tones = ['navy', 'sand', 'clay', 'dusk'];

export default function Services() {
  return (
    <>
      <PageHero label="Our services" lines={['We don’t just tell you', <>what to do. We <em>plan it</em></>, 'with you.']}
        lede="Personalised career guidance and life coaching for students, professionals and adults at every stage of their journey, in four stages with coaching throughout.">
        <Reveal delay={0.8} as="ol" className="steps">
          {stages.map((s) => <li key={s.n}><a href={`#${s.name.toLowerCase()}`} className="ul">{s.name}</a></li>)}
        </Reveal>
      </PageHero>

      {stages.map((s, i) => (
        <section key={s.n} id={s.name.toLowerCase()} className={`stage-row ${i % 2 ? 'flip' : ''}`}>
          <div className="wrap split">
            <div className="sticky">
              <Reveal className="label">{s.n} · {s.name}</Reveal>
              <Lines lines={[s.line]} />
              <Reveal as="ul" className="chips" delay={0.15}>{s.items.map((x) => <li key={x}>{x}</li>)}</Reveal>
              <Picture tone={tones[i]} label="" className="wide" drift={5} />
            </div>
            <div className="offers">
              {s.services.map(([t, who, d], j) => (
                <Reveal key={t} delay={j * 0.1} className="offer">
                  <h3>{t}</h3><p className="meta">{who}</p><p>{d}</p>
                </Reveal>
              ))}
              {s.more.length > 0 && (
                <Reveal className="more">
                  {s.more.map(([t, h]) => <Link key={h} href={h} className="ul">{t} →</Link>)}
                </Reveal>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="always-row pad">
        <div className="wrap split">
          <div>
            <Reveal className="label">Supported throughout</Reveal>
            <Lines lines={[throughout.title]} />
          </div>
          <div>
            <Reveal as="p" className="meta">{throughout.sub}</Reveal>
            <Reveal as="p" delay={0.1} className="body">{throughout.text}</Reveal>
          </div>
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
