import Link from 'next/link';
import Logo from './Logo';
import { email, hours, nav, phones, servicePages } from './content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <Link href="/" className="logo" aria-label="NexCon home"><Logo /></Link>
          <p>Explore. Experience. Empower.</p>
        </div>
        <nav aria-label="Footer">
          {[['Home', '/'], ...nav].map(([t, h]) => <Link key={h} href={h} className="ul">{t}</Link>)}
        </nav>
        <nav aria-label="Services">
          {servicePages.map(([t, h]) => <Link key={h} href={h} className="ul">{t}</Link>)}
        </nav>
        <div className="reach">
          <a className="ul" href={`mailto:${email}`}>{email}</a>
          {phones.map((p) => <a key={p} className="ul" href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>)}
          <span>{hours}</span>
        </div>
        <small>© {new Date().getFullYear()} <span className="nx">NexCon</span></small>
      </div>
    </footer>
  );
}
