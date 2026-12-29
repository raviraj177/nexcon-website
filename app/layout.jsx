import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/manrope';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import './globals.css';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Providers from '../components/Providers';

export const metadata = {
  title: { default: 'NexCon', template: '%s | NexCon' },
  description: 'NexCon helps students discover what fits them, gain real experience, build their profile and apply with confidence.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Providers>
          <a href="#main" className="skip">Skip to content</a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
        <SpeedInsights />
      </body>
    </html>
  );
}
