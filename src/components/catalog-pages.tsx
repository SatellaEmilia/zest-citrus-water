import { ArrowDownRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { flavorHref, flavors, lineupImage, type Flavor } from '@/lib/catalog';
import './catalog-pages.css';

function flavorColors(flavor: Flavor): CSSProperties {
  return {
    '--catalog-accent': flavor.color,
    '--catalog-dark': flavor.background,
  } as CSSProperties;
}

function FlavorCard({ flavor, sizes }: { flavor: Flavor; sizes: string }) {
  const titleId = `card-${flavor.slug}`;

  return (
    <li className="catalog-card" style={flavorColors(flavor)}>
      <Link className="catalog-card-link" href={flavorHref(flavor.slug)} aria-labelledby={titleId}>
        <div className="catalog-card-photo">
          <Image src={flavor.image} alt="" fill sizes={sizes} />
        </div>
        <div className="catalog-card-copy">
          <h3 className="display" id={titleId}>{flavor.name}</h3>
          <p>{flavor.description}</p>
          <span className="micro catalog-card-action">
            Flavor details <ArrowUpRight size={19} strokeWidth={2} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </li>
  );
}

export function LineupPage() {
  return (
    <>
      <section className="catalog-hero catalog-hero--lineup" aria-labelledby="lineup-page-title">
        <div className="site-wrap catalog-hero-grid">
          <div className="catalog-hero-copy">
            <p className="micro catalog-eyebrow">ZEST™ Citrus Water</p>
            <h1 className="display catalog-hero-title" id="lineup-page-title">
              <span>The</span>{' '}<em>Lineup.</em>
            </h1>
            <p className="catalog-lede">Sharp lime, juicy orange, and tart blue raspberry. All served best on ice.</p>
            <a className="button button--lime" href="#flavor-list">
              Find your flavor <ArrowDownRight size={20} aria-hidden="true" />
            </a>
          </div>
          <div className="catalog-photo catalog-photo--lineup">
            <Image
              src={lineupImage}
              alt="Electric Lime, Orange Rush, and Blue Razz bottles on crushed ice"
              fill
              preload
              sizes="(max-width: 800px) calc(100vw - 36px), (max-width: 1440px) 55vw, 770px"
            />
          </div>
        </div>
      </section>

      <section className="site-wrap catalog-section" id="flavor-list" aria-labelledby="flavor-list-title">
        <div className="catalog-section-heading">
          <h2 className="display catalog-section-title" id="flavor-list-title">Pick your flavor.</h2>
          <ArrowDownRight size={40} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <ul className="catalog-list" role="list">
          {flavors.map((flavor) => (
            <FlavorCard key={flavor.slug} flavor={flavor} sizes="(max-width: 640px) calc(100vw - 36px), 33vw" />
          ))}
        </ul>
      </section>
    </>
  );
}

export function FlavorPage({ flavor }: { flavor: Flavor }) {
  const otherFlavors = flavors.filter((option) => option.slug !== flavor.slug);

  return (
    <>
      <section className="catalog-hero catalog-hero--flavor" style={flavorColors(flavor)} aria-labelledby="flavor-page-title">
        <div className="site-wrap">
          <Link className="micro catalog-back-link" href="/flavors/">
            <ArrowLeft size={18} strokeWidth={1.8} aria-hidden="true" /> All flavors
          </Link>
          <div className="catalog-hero-grid">
            <div className="catalog-hero-copy">
              <p className="micro catalog-eyebrow">ZEST™ Citrus Water</p>
              <h1 className="display catalog-hero-title" id="flavor-page-title">{flavor.name}</h1>
              <p className="catalog-lede">{flavor.description}</p>
              <div className="catalog-notes">
                <h2 className="micro">Tasting notes</h2>
                <ul role="list">
                  {flavor.notes.map((note) => <li key={note} className="micro">{note}</li>)}
                </ul>
              </div>
            </div>
            <div className="catalog-photo catalog-photo--flavor">
              <Image
                src={flavor.image}
                alt={`A cold bottle of ${flavor.name} ZEST citrus water splashing through water`}
                fill
                preload
                sizes="(max-width: 800px) calc(100vw - 36px), (max-width: 1440px) 61vw, 820px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="site-wrap catalog-section" aria-labelledby="other-flavors-title">
        <div className="catalog-section-heading">
          <h2 className="display catalog-section-title" id="other-flavors-title">More flavors.</h2>
          <ArrowDownRight size={40} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <ul className="catalog-list catalog-list--related" role="list">
          {otherFlavors.map((option) => (
            <FlavorCard key={option.slug} flavor={option} sizes="(max-width: 640px) calc(100vw - 36px), 49vw" />
          ))}
        </ul>
      </section>
    </>
  );
}
