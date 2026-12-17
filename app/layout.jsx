import '@fontsource-variable/fraunces';
import '@fontsource-variable/inter';
import './globals.css';

export const metadata = {
  title: 'NexCon — Explore. Experience. Empower.',
  description: 'NexCon bridges academic learning and real-world experience through mentorship, internships and career guidance.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <noscript><style>{'[style*="opacity"],[style*="transform"],[style*="clip-path"]{opacity:1!important;transform:none!important;clip-path:none!important}'}</style></noscript>
        {children}
      </body>
    </html>
  );
}
