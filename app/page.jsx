import Link from 'next/link';
import Band from '../components/Band';
import Contact from '../components/Contact';
import Hero from '../components/Hero';
import Journey from '../components/Journey';
import { cases, email, hours, statement, stats, testimonials, why } from '../components/content';
import { Counter, Lines, Picture, Reveal, Words } from '../components/motion';

export default function Home() {
  return (
    <>
      <Hero />

      <section id="about" className="statement pad">
        <div className="wrap">
          <Reveal className="label">Who we are</Reveal>
          <Words className="big" text={statement} />
          <ul className="why">{why.map((w, i) => <Reveal as="li" key={w} delay={i * 0.06}>{w}</Reveal>)}</ul>
        </div>
      </section>

      <section className="wrap figs" aria-label="In numbers">
        {stats.map(([n, t], i) => (
          <Reveal key={t} delay={i * 0.12} className="fig"><b><Counter to={n} /><sup>+</sup></b><span>{t}</span></Reveal>
        ))}
      </section>

      <Journey />

      <section className="wrap split pad">
        <Picture className="tall" tone="sand" label="Photo: a mentoring session" />
        <div>
          <Reveal className="label">Peer advisory network</Reveal>
          <Lines lines={['From students,', <em key="e">for students.</em>]} />
          <Reveal as="p" delay={0.2} className="body">
            Current applicants learn from those who have just made the journey: recent alumni of leading universities who share what applications, essays, interviews and campus life are really like.
          </Reveal>
          <Reveal delay={0.3}><Link href="/services" className="ul">Explore all services →</Link></Reveal>
        </div>
      </section>

      <Band lines={['Try before', <>you <em>decide.</em></>]} note="Placeholder for a real session photo" />

      <section id="cases" className="pad">
        <div className="wrap">
          <Reveal className="label">Case studies</Reveal>
          <Lines lines={['What we’ve', <>actually <em>done.</em></>]} />
          <div className="cases">
            {cases.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.12} className="case">
                <Picture tone={c.tone} label="" drift={4} />
                <h3>{c.title}</h3><p>{c.meta}</p>
              </Reveal>
            ))}
          </div>
          <p className="note">Case study titles and images are placeholders until real stories are added.</p>
        </div>
      </section>

      <section id="testimonials" className="pad flush">
        <div className="wrap">
          <Reveal className="label">Testimonials</Reveal>
          <div className="quotes">
            {testimonials.map((t, i) => (
              <Reveal as="figure" key={t.name} delay={i * 0.2}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>{t.name}<span>{t.role}</span></figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="cta pad">
        <div className="wrap split">
          <div>
            <Lines lines={['Start with a', <em key="e">conversation.</em>]} />
            <Reveal as="p" delay={0.2} className="body">Tell us where you are today. We’ll help you map where you could go next.</Reveal>
            <Reveal as="p" delay={0.3} className="body"><a className="ul" href={`mailto:${email}`}>{email}</a><br />{hours}</Reveal>
          </div>
          <Reveal delay={0.15}><Contact /></Reveal>
        </div>
      </section>
    </>
  );
}
