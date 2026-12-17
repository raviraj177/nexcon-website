import Link from 'next/link';
import { email, hours, nav } from './content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Link href="/" className="logo">Nex<b>con</b></Link>
        <nav aria-label="Footer">{nav.map(([t, h]) => <Link key={h} href={h} className="ul">{t}</Link>)}</nav>
        <div><a className="ul" href={`mailto:${email}`}>{email}</a><br />{hours}</div>
        <small>© {new Date().getFullYear()} NexCon. Explore. Experience. Empower.</small>
      </div>
    </footer>
  );
}
