import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cta, Quote } from '../../../../components/Blocks';
import { testimonials } from '../../../../components/content';
import { detail, servicePages } from '../../content';
import { Lines, Reveal } from '../../../../components/motion';
import { photo } from '../../../../components/photos';
import ServiceHero from '../../../../components/ServiceHero';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(detail).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: detail[slug]?.title };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const d = detail[slug];
  if (!d) notFound();
  const others = servicePages.filter(([, h]) => !h.includes(`/${slug}/`));
  return (
    <>
      <ServiceHero src={photo('heroes', slug)} tone={slug === 'mentorship' ? 'navy' : 'sand'}
        lines={[d.title.split(' ').slice(0, -1).join(' '), <em key="e">{d.title.split(' ').at(-1)}</em>]} />

      <section className="svc-intro">
        <div className="wrap">
          <Lines lines={[d.head[0], <em key="e">{d.head[1]}</em>]} />
          <Reveal as="p" delay={0.2} className="lede">{d.intro}</Reveal>
        </div>
      </section>

      {d.tracks.length > 0 && (
        <section className="pad flush">
          <div className="wrap tracks">
            {d.tracks.map(([t, x], i) => (
              <Reveal key={t} delay={i * 0.12} className="track-card">
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3><p>{x}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {d.steps && (
        <section className="pad journey-dark">
          <div className="wrap">
            <Reveal className="label">{d.stepsTitle}</Reveal>
            <ol className="how">
              {d.steps.map(([t, x], i) => (
                <Reveal as="li" key={t} delay={i * 0.1}>
                  <span className="no">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{t}</h3><p>{x}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {d.lists.map(([title, items]) => (
        <section key={title} className="pad list-row">
          <div className="wrap split top">
            <Lines lines={[title]} />
            <ul className="lines">
              {items.map((x, i) => {
                const [a, b] = x.split(': ');
                return <Reveal as="li" key={x} delay={i * 0.06}>{b ? <><strong>{a}</strong><span>{b}</span></> : a}</Reveal>;
              })}
            </ul>
          </div>
        </section>
      ))}

      {d.note && (
        <section className="pad flush"><div className="wrap"><Reveal as="p" className="note-big">{d.note}</Reveal></div></section>
      )}

      {d.quotes && (
        <section className="pad flush">
          <div className="wrap">
            <Reveal className="label">What participants are saying</Reveal>
            <div className="quotes three">{d.quotes.map((q, i) => <Quote key={q} t={testimonials[q]} i={i} />)}</div>
          </div>
        </section>
      )}

      <section className="pad flush">
        <div className="wrap">
          <Reveal className="label">More programs</Reveal>
          <div className="program-links">
            {others.map(([t, h]) => <Reveal key={h}><Link href={h}><span>{t}</span><b>→</b></Link></Reveal>)}
          </div>
        </div>
      </section>

      <Cta title={d.cta[0]} text={d.cta[1]} button={d.cta[2]} />
    </>
  );
}
