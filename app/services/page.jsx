import Link from 'next/link';
import { Cta, PageHero } from '../../components/Blocks';
import { Planner, Staircase } from '../../components/CompleteJourney';
import { servicesIntro } from '../../components/content';
import { Lines, Picture, Reveal } from '../../components/motion';
import { photo } from '../../components/photos';
import { complete, offerings } from '../../components/services';
import ValueIcon from '../../components/ValueIcon';

export const metadata = { title: 'Services' };

const look = [['navy', 'radar'], ['clay', 'Build Your Portfolio'], ['sand', 'chats'], ['navy', 'cap']];

export default function Services() {
  return (
    <>
      <PageHero label={servicesIntro.label}
        lines={['We don’t just tell you', 'what to do, we', <><em>PLAN</em> it with you</>]}
        lede={servicesIntro.text} />

      {/* The four core services */}
      <section className="pad flush svc-wrap">
        <div className="wrap paths core">
          {offerings.map((s, i) => (
            <Reveal as="article" key={s.slug} delay={(i % 2) * 0.14} className={`path${look[i][0] === 'navy' ? '' : ' alt'}`}>
              <Picture tone={look[i][0]} src={photo(s.slug, 'card')} alt="" drift={4}
                art={<span className="path-art"><ValueIcon name={look[i][1]} /></span>} />
              <div className="path-body">
                <h2><Link href={s.href} className="svc-link">{s.title}</Link></h2>
                <p className="brief">{s.brief}</p>
                <ul className="bullets">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <span className="go" aria-hidden="true">See the full service <span className="arr">→</span></span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Complete University Admissions Journey */}
      <section className="complete pad" id="complete-journey">
        <div className="wrap">
          <Lines lines={[complete.title[0], <em key="e">{complete.title[1]}</em>]} />
          <Reveal as="p" delay={0.15} className="lede">{complete.text}</Reveal>
          <Staircase steps={offerings.map(({ href, title, phase, adds }) => ({ href, title, phase, adds }))} />
          <div className="choice">
            {complete.choice.map(([t, x], i) => (
              <Reveal key={t} delay={i * 0.12}><h3>{t}</h3><p>{x}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Which one fits */}
      <section className="pad" id="planner">
        <div className="wrap">
          <Lines lines={['One service,', <>or the <em>whole journey?</em></>]} />
          <Reveal as="p" delay={0.15} className="lede">Tick what you need help with and we’ll suggest where to start.</Reveal>
          <Planner services={offerings.map(({ href, title, bullets }) => ({ href, title, bullets }))} />
        </div>
      </section>

      <Cta title={['Not sure where', <>to <em>begin?</em></>]} text="Most families start with a single conversation. We’ll tell you honestly what fits." />
    </>
  );
}
