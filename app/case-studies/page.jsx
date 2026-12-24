import Link from 'next/link';
import { Cta, PageHero } from '../../components/Blocks';
import Universities from '../../components/Universities';
import { peerNetwork, universities, work } from '../../components/content';
import { Lines, Picture, Reveal } from '../../components/motion';
import { withLogos } from '../../components/photos';

export const metadata = { title: 'Case studies' };

export default function CaseStudies() {
  return (
    <>
      <PageHero label="Case studies" lines={['What we’ve', <>actually <em>done.</em></>]}
        lede="Programs, talks and networks NexCon has built with students, schools and partners." />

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

      <section id="peer-network" className="pad journey-dark">
        <div className="wrap">
          <Reveal className="label">Pathways</Reveal>
          <Lines lines={['The peer', <em key="e">network.</em>]} />
          <div className="cols">{peerNetwork.map((p, i) => <Reveal as="p" key={i} delay={i * 0.12} className="body">{p}</Reveal>)}</div>
          <Reveal className="label" style={{ marginTop: 72 }}>Where our peers study</Reveal>
          <Universities items={withLogos(universities)} />
          <Reveal><Link href="/contact/" className="btn light">Join the network <span className="arr">→</span></Link></Reveal>
        </div>
      </section>

      <Cta title={['Your story', <>could be <em>next.</em></>]} text="Start with one conversation about where you are and where you want to go." />
    </>
  );
}
