import { Cta, PageHero } from '../../components/Blocks';
import { work } from '../../components/content';
import { Lines, Picture, Reveal } from '../../components/motion';

export const metadata = { title: 'Case studies' };

export default function CaseStudies() {
  return (
    <>
      <PageHero label="Case studies" lines={['What we’ve', <>actually <em>done.</em></>]}
        lede="Programs and talks NexCon has built with students, schools and partners." />

      {work.map((w, i) => (
        <section key={w.title} className={`work-row ${i % 2 ? 'flip' : ''}`}>
          <div className="wrap split">
            <Picture className="wide" tone={w.tone} label="" drift={5} />
            <div>
              <Reveal className="label">{w.tag}</Reveal>
              <Lines lines={[w.title]} />
              <Reveal as="p" delay={0.15} className="body">{w.text}</Reveal>
            </div>
          </div>
        </section>
      ))}

      <Cta title={['Your story', <>could be <em>next.</em></>]} text="Start with one conversation about where you are and where you want to go." />
    </>
  );
}
