import Link from 'next/link';
import { nx } from '../components/brand';
import { Quote } from '../components/Blocks';
import Contact from '../components/Contact';
import Hero from '../components/Hero';
import Journey from '../components/Journey';
import Newspaper from '../components/Newspaper';
import PeerMap from '../components/PeerMap';
import Universities from '../components/Universities';
import { email, hours, intro, newsText, statement, stats, testimonials, universities, why, work } from '../components/content';
import { Lines, Picture, Reveal, Words } from '../components/motion';
import { photo, withLogos } from '../components/photos';
import Stats from '../components/Stats';

export default function Home() {
  const news = photo('home', 'newspaper');
  return (
    <>
      <Hero />

      <section className="statement pad">
        <div className="wrap">
          <Reveal className="label">Crafting legacies, elevating careers</Reveal>
          <Words className="big" text={statement} />
          <div className="cols">
            {intro.map((p, i) => <Reveal as="p" key={i} delay={i * 0.12} className="body">{p}</Reveal>)}
          </div>
        </div>
      </section>

      <Stats items={stats.map(({ photo: file, ...s }) => ({ ...s, src: photo('home', file) }))} />

      <Journey />

      <section className="wrap split pad">
        <Reveal as="figure" className="clipping">
          <a href={news} target="_blank" rel="noopener noreferrer" aria-label="Open the newspaper article full size">
            <Newspaper src={news} cover={photo('home', 'newspaper-cover')} width={970} height={772} alt="Hindi Milap newspaper report on a career guidance programme for school students in Hyderabad, with photos of the speakers and audience" />
          </a>
          <figcaption>Hindi Milap, 4 March 2025, page 15</figcaption>
        </Reveal>
        <div>
          <Reveal className="label">Why choose us</Reveal>
          <Lines className="news-title" lines={['Recognized for', 'thought leadership', <>in <em>career awareness</em></>]} />
          <Reveal as="p" delay={0.2} className="body">{newsText}</Reveal>
          <ul className="why">{why.map((w, i) => <Reveal as="li" key={w} delay={0.2 + i * 0.06}>{w}</Reveal>)}</ul>
        </div>
      </section>

      <PeerMap />

      <section className="pad">
        <div className="wrap">
          <div className="head-row">
            <div>
              <Reveal className="label">Peer advisory network</Reveal>
              <Lines lines={['From students,', <em key="e">for students.</em>]} />
            </div>
            <Reveal as="p" delay={0.2} className="body">The Peer Advisory Network connects students currently pursuing their education with those who have recently navigated their academic journey.</Reveal>
          </div>
          <Universities items={withLogos(universities)} />
          <Reveal className="row"><Link href="/case-studies/#peer-network" className="btn">Join the network <span className="arr">→</span></Link></Reveal>
        </div>
      </section>

      <section className="pad flush">
        <div className="wrap">
          <Reveal className="label">Case studies</Reveal>
          <Lines lines={['What we’ve', <>actually <em>done.</em></>]} />
          <div className="cases">
            {work.slice(0, 3).map((c, i) => (
              <Reveal key={c.title} delay={i * 0.12} className="case">
                <Link href="/case-studies/">
                  <Picture tone={c.tone} label="" drift={4} />
                  <p className="meta">{nx(c.tag)}</p>
                  <h3>{c.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pad flush">
        <div className="wrap">
          <Reveal className="label">Testimonials</Reveal>
          <div className="quotes">{testimonials.slice(0, 2).map((t, i) => <Quote key={i} t={t} i={i} />)}</div>
          <Reveal className="row" style={{ marginTop: 48 }}><Link href="/testimonials/" className="ul">Read more from students and parents →</Link></Reveal>
        </div>
      </section>

      <section className="cta pad">
        <div className="wrap split">
          <div>
            <Lines lines={['Start with a', <em key="e">conversation.</em>]} />
            <Reveal as="p" delay={0.2} className="body">Get in touch for more information about our services, or to schedule a session.</Reveal>
            <Reveal as="p" delay={0.3} className="body"><a className="ul" href={`mailto:${email}`}>{email}</a><br />{hours}</Reveal>
          </div>
          <Reveal delay={0.15}><Contact /></Reveal>
        </div>
      </section>
    </>
  );
}
