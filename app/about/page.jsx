import { Cta, PageHero } from '../../components/Blocks';
import { story, team, values } from '../../components/content';
import { Lines, Picture, Reveal } from '../../components/motion';

export const metadata = { title: 'About' };

export default function About() {
  return (
    <>
      <PageHero label="About us" lines={['Bridging learning', <>and <em>life.</em></>]}
        lede="NexCon connects knowledge with application, passion with purpose, and ambition with meaningful opportunities." />

      <section className="pad flush">
        <div className="wrap split top">
          <div className="sticky">
            <Reveal className="label">Our story</Reveal>
            <Picture className="tall" tone="navy" label="Photo: NexCon in action" />
          </div>
          <div className="prose">
            {story.map((p, i) => <Reveal as="p" key={i} className={i === 0 ? 'first' : ''}>{p}</Reveal>)}
          </div>
        </div>
      </section>

      <section className="pad team-wrap">
        <div className="wrap">
          <Reveal className="label">The team</Reveal>
          <Lines lines={['The people', <>behind <em>NexCon.</em></>]} />
          <div className="team">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.15} className="member">
                <Picture tone={m.tone} src={m.photo} alt={m.name} label={`Photo: ${m.name}`} drift={4} />
                <p className="meta">{m.role}</p>
                <h3>{m.name}</h3>
                <p>{m.bio}</p>
                <a className="ul" href={m.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pad values-wrap">
        <div className="wrap">
          <Reveal className="label">Core values</Reveal>
          <ol className="values">
            {values.map((v, i) => (
              <Reveal as="li" key={v} delay={i * 0.08}><span>{String(i + 1).padStart(2, '0')}</span>{v}</Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Cta title={['Explore. Experience.', <em key="e">Empower.</em>]} text="Tell us where you are today. We’ll help you map where you could go next." />
    </>
  );
}
