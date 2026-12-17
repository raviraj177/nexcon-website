import Nav from '../components/Nav';
import Journey from '../components/Journey';
import Contact from '../components/Contact';
import Hero from '../components/Hero';
import { FadeUp, Lines, Picture } from '../components/motion';
import { cases, email, stats, testimonials, why } from '../components/content';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />

        <section id="about" className="wrap split">
          <div>
            <p className="eyebrow">Who we are</p>
            <Lines lines={['Success needs', 'more than marks.']} />
            <FadeUp delay={0.2}>
              <p>NexCon bridges academic learning and real-world experience through mentorship, internships and career guidance.</p>
            </FadeUp>
            <ul className="why">{why.map((w, i) => <li key={w}><FadeUp delay={i * 0.06}>{w}</FadeUp></li>)}</ul>
          </div>
          <Picture className="tall" tone="b" label="Photo: a mentoring session" />
        </section>

        <div className="wrap stats">
          {stats.map(([n, t], i) => <FadeUp key={t} delay={i * 0.12}><b>{n}</b><span>{t}</span></FadeUp>)}
        </div>

        <Journey />

        <section id="cases" className="wrap">
          <p className="eyebrow">Case studies</p>
          <Lines lines={['What we’ve actually done.']} />
          <div className="cards">
            {cases.map((c, i) => (
              <FadeUp key={c.title} delay={i * 0.14}>
                <article className="card">
                  <Picture tone={['a', 'b', 'c'][i]} label="Photo" />
                  <h3>{c.title}</h3><p>{c.text}</p>
                </article>
              </FadeUp>
            ))}
          </div>
        </section>

        <section id="testimonials" className="wrap quotes">
          <p className="eyebrow">What students and parents say</p>
          {testimonials.map((t) => (
            <FadeUp key={t.name}>
              <figure><blockquote>“{t.quote}”</blockquote><figcaption>{t.name}</figcaption></figure>
            </FadeUp>
          ))}
        </section>

        <section id="contact" className="contact">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Get started</p>
              <Lines lines={['Take the', 'first step.']} />
              <p><a href={`mailto:${email}`}>{email}</a><br />Monday to Friday, 9 AM to 6 PM</p>
            </div>
            <FadeUp delay={0.15}><Contact /></FadeUp>
          </div>
        </section>
      </main>
      <footer className="wrap"><span>© {new Date().getFullYear()} NexCon</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
