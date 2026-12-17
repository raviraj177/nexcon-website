import Link from 'next/link';
import { stages, throughout } from '../../components/content';
import { Lines, Picture, Reveal } from '../../components/motion';

export const metadata = { title: 'Services' };
const tones = ['navy', 'sand', 'clay', 'dusk'];

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal className="label">Services</Reveal>
          <Lines as="h1" onLoad delay={0.1} lines={['We plan it', <em key="e">with you.</em>]} />
          <Reveal as="p" delay={0.6} className="lede">
            Success isn’t only about qualifications. It’s about knowing what fits and being ready to pursue it. Our work follows four stages, with coaching throughout.
          </Reveal>
          <Reveal delay={0.8} as="ol" className="steps">
            {stages.map((s) => <li key={s.n}><a href={`#${s.name.toLowerCase()}`} className="ul">{s.name}</a></li>)}
          </Reveal>
        </div>
      </section>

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
              {s.services.map(([t, d], j) => (
                <Reveal key={t} delay={j * 0.1} className="offer">
                  <h3>{t}</h3><p>{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="always-row pad">
        <div className="wrap">
          <Reveal className="label">Supported throughout</Reveal>
          <Lines lines={[throughout.title]} />
          <Reveal as="p" delay={0.2} className="body">{throughout.text}</Reveal>
        </div>
      </section>

      <section className="cta pad center">
        <div className="wrap">
          <Lines lines={['Not sure where', <>to <em>begin?</em></>]} />
          <Reveal as="p" delay={0.2} className="body">Most families start with a single conversation. We’ll tell you honestly which stage fits.</Reveal>
          <Reveal delay={0.3}><Link href="/#contact" className="btn light">Book a conversation <span className="arr">→</span></Link></Reveal>
        </div>
      </section>
    </>
  );
}
