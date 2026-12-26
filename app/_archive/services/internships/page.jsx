import Link from 'next/link';
import { internships as d, servicePages } from '../../content';
import { HowSteps, Orbit, WhyBoxes } from '../../../../components/Internships';
import { Lines, Picture, Reveal, Words } from '../../../../components/motion';
import { photo } from '../../../../components/photos';
import ServiceHero from '../../../../components/ServiceHero';
import ValueIcon from '../../../../components/ValueIcon';

export const metadata = { title: 'Internships' };

export default function Internships() {
  const others = servicePages.filter(([, h]) => h !== '/old/services/internships/');
  return (
    <>
      <ServiceHero src={photo('heroes', 'internships')} lines={['Internship', <em key="e">opportunities</em>]} />

      <section className="svc-intro">
        <div className="wrap"><Reveal as="p" className="lede">{d.intro}</Reveal></div>
      </section>

      {/* Two pathways */}
      <section className="pad flush">
        <div className="wrap paths">
          {d.pathways.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.14} className={`path${i ? ' alt' : ''}`}>
              <Picture tone={i ? 'clay' : 'navy'} src={photo('internships', p.photo)} alt={p.title}
                art={<span className="path-art"><ValueIcon name={p.icon} /></span>} drift={4} />
              <div className="path-body">
                <span className="no">Pathway {String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                {p.kicker && <p className="kicker">{p.kicker}</p>}
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="pad journey-dark hiw-wrap">
        <div className="wrap">
          <Reveal className="label">{d.howLabel}</Reveal>
          <Lines lines={[d.howTitle.charAt(0) + d.howTitle.slice(1).toLowerCase()]} />
          <HowSteps steps={d.steps} />
        </div>
      </section>

      {/* Who is it for */}
      <section className="pad who-wrap">
        <div className="wrap split top">
          <div className="sticky">
            <Lines lines={[d.whoTitle.split(' ').slice(0, -1).join(' '), <em key="e">{d.whoTitle.split(' ').at(-1)}</em>]} />
          </div>
          <ul className="who-list">
            {d.who.map((x, i) => (
              <Reveal as="li" key={x} delay={i * 0.08}>
                <span className="tick"><ValueIcon name="Tick" /></span>
                <span className="who-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="who-t">{x}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Partners */}
      <section className="partners">
        <div className="wrap split">
          <Reveal><Orbit /></Reveal>
          <div>
            <Reveal className="label">Partners</Reveal>
            <Words className="partners-lead" text={d.partners[0]} />
            <Reveal as="p" delay={0.2} className="soon"><i aria-hidden="true" />{d.partners[1]}</Reveal>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="pad why-wrap">
        <div className="wrap">
          <Lines lines={['Why Choose', <em key="e">{d.whyTitle.replace('Why Choose ', '')}</em>]} />
          <WhyBoxes items={d.why} />
          <Reveal as="p" delay={0.2} className="note-big why-close">{d.whyClose}</Reveal>
        </div>
      </section>

      {/* Close */}
      <section className="cta pad center intern-close">
        <div className="wrap">
          <Reveal as="p" className="close-line">{d.close}</Reveal>
          <Reveal delay={0.2} className="row center-row">
            <Link href="/contact/" className="btn light">Apply today <span className="arr">→</span></Link>
            <Link href="/contact/" className="btn light">Book a free call <span className="arr">→</span></Link>
          </Reveal>
        </div>
      </section>

      <section className="pad">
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
