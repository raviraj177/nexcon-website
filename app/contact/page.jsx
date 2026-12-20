import { PageHero } from '../../components/Blocks';
import Contact from '../../components/Contact';
import Faq from '../../components/Faq';
import { email, faqs, hours, phones } from '../../components/content';
import { Lines, Reveal } from '../../components/motion';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <>
      <PageHero label="Contact us" lines={['We’re here', <>to <em>help.</em></>]}
        lede="Get in touch for more information about our services, or to schedule a session." />
      <section className="pad flush">
        <div className="wrap split top">
          <div className="reach-list">
            <Reveal><span className="meta">Email</span><a className="ul" href={`mailto:${email}`}>{email}</a></Reveal>
            <Reveal delay={0.1}><span className="meta">Phone</span>{phones.map((p) => <a key={p} className="ul" href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>)}</Reveal>
            <Reveal delay={0.2}><span className="meta">Business hours</span><span>{hours}</span></Reveal>
          </div>
          <Reveal delay={0.15}>
            <h2 className="form-title">Have a question or need assistance?</h2>
            <Contact dark={false} />
          </Reveal>
        </div>
      </section>
      <section className="pad">
        <div className="wrap">
          <Reveal className="label">FAQ</Reveal>
          <Lines lines={['Frequently asked', <em key="e">questions.</em>]} />
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
