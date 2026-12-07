'use client';

import { ArrowDownRight, ArrowUp } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { siteHref } from '@/lib/catalog';

function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <a href={siteHref('/')} className={footer ? 'wordmark wordmark--footer' : 'wordmark'} aria-label="ZEST home">
      <span>ZEST</span><sup aria-hidden="true">™</sup>
    </a>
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
          <a href={siteHref('/')} aria-current={pathname === '/' ? 'page' : undefined}>Home</a>
          <a href={siteHref('/flavors/')} aria-current={onLineup ? 'page' : undefined}>The lineup</a>
        </nav>
        <a href={siteHref('/#flavors')} className="button button--header header-picker">
          Meet the bottle <ArrowDownRight size={16} aria-hidden="true" />
        </a>
        <a href={siteHref('/flavors/')} className="button button--header header-lineup" aria-current={onLineup ? 'page' : undefined}>
          The lineup <ArrowDownRight size={16} aria-hidden="true" />
        </a>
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
