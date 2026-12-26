import Link from 'next/link';
import { notFound } from 'next/navigation';
import { nx } from '../../../components/brand';
import { Cta } from '../../../components/Blocks';
import { HowSteps, WhyBoxes } from '../../../components/Internships';
import { Lines, Picture, Reveal, Words } from '../../../components/motion';
import PhotoStrip from '../../../components/PhotoStrip';
import { photo } from '../../../components/photos';
import ServiceHero from '../../../components/ServiceHero';
import { complete, offerings } from '../../../components/services';
import Slides from '../../../components/Slides';
import ValueIcon from '../../../components/ValueIcon';

export const dynamicParams = false;
export function generateStaticParams() {
  return offerings.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = offerings.find((x) => x.slug === slug);
  return { title: s?.title, description: s?.brief };
}

const Title = ({ lines }) => <Lines lines={[lines[0], <em key="e">{lines[1]}</em>]} />;

// One renderer per kind of section. Each service lists its sections, in order, in components/services.js.
const blocks = {
  // Two cells with a photo and a description.
  cells: ({ b, slug }) => (
    <section className={`pad ${b.title ? '' : 'flush'}`}>
      <div className="wrap">
        {b.title && <div className="block-head"><Title lines={b.title} /></div>}
        <div className="paths">
          {b.items.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.14} className={`path${i ? ' alt' : ''}`}>
              <Picture tone={i ? 'clay' : 'navy'} src={photo(slug, p.photo)} alt={p.title}
                art={<span className="path-art"><ValueIcon name={p.icon} /></span>} drift={4} />
              <div className="path-body">
                <h3>{p.title}</h3>
                <p className="kicker">{p.kicker}</p>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  ),
  // Click-to-shift slides, one for each part of the service.
  slides: ({ b }) => (
    <section className="pad why-wrap">
      <div className="wrap">
        <div className="block-head"><Title lines={b.title} /><Reveal as="p" delay={0.15}>{b.text}</Reveal></div>
        <Slides items={b.items} label={b.title.join(' ')} />
      </div>
    </section>
  ),
  // Four steps over a softly blurred photo.
  steps: ({ b, slug, tone }) => {
    const src = photo(slug, 'steps');
    return (
      <section className={`pad journey-dark hiw-wrap blurred tone-${tone}`}>
        <div className="hiw-bg" aria-hidden="true">
          {src ? <img src={src} alt="" loading="lazy" /> : <span className="svc-hero-ph"><i /><i /><i /></span>}
        </div>
        <div className="wrap">
          <Title lines={b.title} />
          <HowSteps steps={b.items} />
        </div>
      </section>
    );
  },
  // Heading that stays put while the text moves past, with a strip of short facts.
  feature: ({ b }) => (
    <section className="pad journey-dark diplomats">
      <div className="wrap">
        <div className="split top">
          <div className="sticky">
            <Reveal className="label">{b.label}</Reveal>
            <Title lines={b.title} />
          </div>
          <div className="diplomats-body">
            {b.paras.map((p, i) => <Reveal as="p" key={i} delay={i * 0.12}>{p}</Reveal>)}
          </div>
        </div>
        <ul className="facts">
          {b.facts.map(([n, t], i) => <Reveal as="li" key={n} delay={i * 0.1}><b>{n}</b><span>{t}</span></Reveal>)}
        </ul>
      </div>
    </section>
  ),
  // Big title rising from below, text beside it, then photos to drag through.
  strip: ({ b, slug }) => (
    <section className="pad strip-wrap">
      <div className="wrap split top">
        <Title lines={b.title} />
        <Reveal as="p" delay={0.15} className="strip-text">{b.text}</Reveal>
      </div>
      <Reveal delay={0.2}>
        <PhotoStrip label={b.title.join(' ')} photos={b.photos.map(([name, title]) => ({ name, title, src: photo(slug, name) }))} />
      </Reveal>
    </section>
  ),
  // Checklist whose boxes tick themselves.
  who: ({ b }) => (
    <section className="pad who-wrap">
      <div className="wrap split top">
        <div className="sticky"><Title lines={b.title || ['Who is', 'it for?']} /></div>
        <ul className="who-list plain">
          {b.items.map((x, i) => (
            <Reveal as="li" key={x} delay={i * 0.08}>
              <span className="tick"><ValueIcon name="Tick" /></span>
              <span className="who-t">{x}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  ),
  // Country flags, without names, beside a short text.
  flags: ({ b }) => (
    <section className="partners">
      <div className="wrap split">
        <ul className="flags">
          {b.flags.map(([file, name], i) => (
            <Reveal as="li" key={file} delay={i * 0.1} y={20}><img src={`/images/flags/${file}`} alt={name} /></Reveal>
          ))}
        </ul>
        <div>
          <Reveal className="label">{b.label}</Reveal>
          <Words className="partners-lead" text={b.lead} />
          <Reveal as="p" delay={0.2} className="orbit-text">{b.text}</Reveal>
        </div>
      </div>
    </section>
  ),
  // Boxes whose icon and border light up on hover.
  why: ({ b }) => (
    <section className="pad flush why-wrap">
      <div className="wrap">
        <Title lines={b.title} />
        <WhyBoxes items={b.items} />
      </div>
    </section>
  ),
};

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = offerings.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <ServiceHero src={photo('heroes', slug)} tone={s.tone} className={slug === 'profile-building' ? '' : 'long'}
        lines={[s.hero[0], <em key="e">{s.hero[1]}</em>]} />

      <section className={`svc-intro${s.blocks[0].type === 'flags' ? ' gap' : ''}`}>
        <div className="wrap"><Reveal as="p" className="lede">{nx(s.intro)}</Reveal></div>
      </section>

      {s.blocks.filter((b) => !b.hidden).map((b, i) => {
        const Block = blocks[b.type];
        return <Block key={i} b={b} slug={slug} tone={s.tone} />;
      })}

      {/* Where this service sits in the complete journey; doubles as the links to the other three. */}
      <section className="pad route">
        <div className="wrap">
          <div className="block-head">
            <h2><Link href="/services/#complete-journey">{complete.title.join(' ')}</Link></h2>
          </div>
          <ol className="route-row">
            {offerings.map((o) => (
              <li key={o.slug} className={o.slug === slug ? 'now' : ''}>
                <Link href={o.href} aria-current={o.slug === slug ? 'page' : undefined}>
                  <span>{o.slug === slug ? 'You are here' : o.phase}</span>
                  <b>{o.title}</b>
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/services/#complete-journey" className="btn">See the complete journey</Link>
        </div>
      </section>

      <Cta title={[s.cta[0][0], <em key="e">{s.cta[0][1]}</em>]} text={s.cta[1]} />
    </>
  );
}
