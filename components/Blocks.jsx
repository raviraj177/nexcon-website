import Link from 'next/link';
import { nx } from './brand';
import { Lines, Reveal } from './motion';

export function PageHero({ label, lines, lede, children }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Reveal className="label">{label}</Reveal>
        <Lines as="h1" onLoad delay={0.1} lines={lines} />
        {lede && <Reveal as="p" delay={0.6} className="lede">{lede}</Reveal>}
        {children}
      </div>
    </section>
  );
}

export function Cta({ title, text, button = 'Book a conversation', href = '/contact/' }) {
  return (
    <section className="cta pad center">
      <div className="wrap">
        <Lines lines={Array.isArray(title) ? title : [title]} />
        {text && <Reveal as="p" delay={0.2} className="body">{text}</Reveal>}
        <Reveal delay={0.3}><Link href={href} className="btn light">{button} <span className="arr">→</span></Link></Reveal>
      </div>
    </section>
  );
}

export function Quote({ t, i = 0 }) {
  return (
    <Reveal as="figure" delay={(i % 2) * 0.15} className="quote">
      <blockquote>{nx(t.quote)}</blockquote>
      <figcaption>{t.name}<span>{t.role}</span></figcaption>
    </Reveal>
  );
}
