'use client';

import { ArrowDownRight, ArrowUp } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={footer ? 'wordmark wordmark--footer' : 'wordmark'} aria-label="ZEST home">
      <span>ZEST</span><sup aria-hidden="true">™</sup>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const onLineup = /^\/flavors\/?$/.test(pathname);

  return (
    <header className="site-header">
      <div className="site-wrap header-inner flex items-center justify-between">
        <Wordmark />
        <nav className="header-nav hidden items-center md:flex" aria-label="Main navigation">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
          <Link href="/flavors/" aria-current={onLineup ? 'page' : undefined}>The lineup</Link>
        </nav>
        <Link href="/#flavors" className="button button--header header-picker">
          Meet the bottle <ArrowDownRight size={16} aria-hidden="true" />
        </Link>
        <Link href="/flavors/" className="button button--header header-lineup" aria-current={onLineup ? 'page' : undefined}>
          The lineup <ArrowDownRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-wrap footer-inner flex items-center justify-between gap-4">
        <Wordmark footer />
        <span className="footer-label micro">ZEST™ CITRUS WATER</span>
        <a className="back-link micro flex items-center gap-2" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
