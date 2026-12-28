import { Cta, PageHero } from '../../components/Blocks';
import { story, storyClose, storyParts, team, values } from '../../components/content';
import { Lines, Picture, Reveal, Words } from '../../components/motion';
import { nx } from '../../components/brand';
import { photo } from '../../components/photos';
import ValueIcon from '../../components/ValueIcon';

export const metadata = { title: 'About us' };

// One person: photo on one side, role, name, bio and LinkedIn on the other.
// Photos come from public/images/about/ (see the README there).
function Person({ m, file, flip }) {
  const [first, ...rest] = m.name.split(' ');
  return (
    <section className={`pad flush person${flip ? ' flip' : ''}`}>
      <div className="wrap split top">
        <div className="portrait">
          <Picture className="round" tone={m.tone} src={photo('about', file)} alt={m.name} label={m.name} slot={`images/about/${file}.jpg`} person drift={0} />
          <span className="portrait-tag">{m.role}</span>
        </div>
        <div className="person-text">
          <Reveal className="label">{m.role}</Reveal>
          <Lines lines={[first, <em key="e">{rest.join(' ')}</em>]} />
          <Reveal as="p" delay={0.2} className="bio">{m.bio}</Reveal>
          <Reveal delay={0.3}>
            <a className="btn small" href={m.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span className="arr">↗</span></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const [founder, advisor] = team;
  return (
    <>
      <PageHero label="About us" lines={['Bridging learning', <>and <em>life.</em></>]} />

      <section className="pad flush story">
        <div className="wrap">
          <Reveal className="label">Our story</Reveal>
          <Words className="story-lead" text={story[0]} />
          <div className="story-cols">
            {storyParts.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.12} className="story-col">
                <Picture tone={['sand', 'clay', 'navy'][i]} src={photo('about', `story-${i + 1}`)} alt="" label={`Our story ${i + 1}`} slot={`images/about/story-${i + 1}.jpg`} drift={5} />
                <div className="story-head">
                  <span className="no">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{p.title}</h3>
                </div>
                <p>{nx(p.text)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="story-close center">
        <div className="wrap">
          <Lines lines={storyClose[0].split(' ').map((w, i, a) => (i === a.length - 1 ? <em key={w}>{w}</em> : w))} />
          <Reveal as="p" delay={0.3} className="note-big">{storyClose[1]}</Reveal>
        </div>
      </section>

      <Person m={founder} file="founder" />

      <Person m={advisor} file="advisor" flip />

      <section className="pad values-wrap">
        <div className="wrap">
          <Reveal className="label">Core values</Reveal>
          <ul className="value-row">
            {values.map((v, i) => (
              <Reveal as="li" key={v} delay={i * 0.1}>
                <span className="ring"><ValueIcon name={v} /></span>
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <b>{v}</b>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Cta title={['Ready to', <em key="e">get started?</em>]} text="Tell us where you are today. We’ll help you map where you could go next." button="Get started" />
    </>
  );
}
