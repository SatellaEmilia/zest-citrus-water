import type { Metadata } from 'next';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import '@fontsource/barlow-condensed/latin-900-italic.css';
import '@fontsource/space-mono/latin-700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'ZEST™ Citrus Water | Stay Zesty',
  description: 'Crisp water. Loud citrus. Meet Electric Lime, Orange Rush, and Blue Razz in the ZEST citrus water lineup.',
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/zest-icon.png` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
