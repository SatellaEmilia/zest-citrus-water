'use client';

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight, ArrowUp, Asterisk, CirclePlus, Zap } from 'lucide-react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { type CSSProperties, useEffect, useRef, useState } from 'react';

const imagesPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/images`;
const heroImage = `${imagesPath}/zest-electric-lime.webp`;
const lineupImage = `${imagesPath}/zest-lineup.webp`;

const PhotoGlints = dynamic(() => import('./photo-glints'), { ssr: false });

const flavors = [
  {
    name: 'Electric Lime',
    color: '#cbff24',
    image: `${imagesPath}/flavor-electric-lime.webp`,
    description: 'Bright lime with a sharp citrus snap and a clean, ice-cold finish.',
  },
  {
    name: 'Orange Rush',
    color: '#ff8a25',
    image: `${imagesPath}/flavor-orange-rush.webp`,
    description: 'Juicy orange up front with a zippy citrus finish.',
  },
  {
    name: 'Blue Razz',
    color: '#18d9fb',
    image: `${imagesPath}/flavor-blue-razz.webp`,
    description: 'Tart blue raspberry with a bright twist of lemon.',
  },
];

function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#top" className={footer ? 'wordmark wordmark--footer' : 'wordmark'} aria-label="ZEST home">
      <span>ZEST</span><sup aria-hidden="true">™</sup>
    </a>
  );
}

export default function ProductSite() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const glintsRequested = useInView(stage, { once: true, margin: '100px' });
  const reducedMotion = useReducedMotion();
  const [flavorIndex, setFlavorIndex] = useState(0);
  const flavor = flavors[flavorIndex];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.hero-photo', {
        yPercent: 8,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.fromTo('.stage-frame', { scale: 1.07 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.flavor-stage', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, root);

    return () => media.revert();
  }, []);

  return (
    <div ref={root} id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="site-wrap header-inner flex items-center justify-between">
          <Wordmark />
          <nav className="header-nav hidden items-center md:flex" aria-label="Main navigation">
            <a href="#top">Home</a>
            <a href="#flavors">Flavors</a>
            <a href="#lineup">The lineup</a>
          </nav>
          <a className="button button--header" href="#flavors">
            Meet the bottle <ArrowDownRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="main-content">
        <section className="hero relative isolate overflow-hidden" aria-labelledby="hero-title">
          <div className="hero-media" aria-hidden="true">
            <Image className="hero-photo" src={heroImage} alt="" fill preload sizes="(max-width: 800px) 980px, 100vw" quality={88} />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="site-wrap hero-inner relative flex items-center">
            <div className="hero-copy">
              <div className="hero-label micro"><span /> ZEST™ CITRUS WATER</div>
              <h1 id="hero-title" className="display hero-title"><span>Stay</span> <em>Zesty.</em></h1>
              <p className="hero-description">Crisp water. Loud citrus.<br />Best served ice cold.</p>
              <a className="button button--lime" href="#flavors">
                Explore the flavors <ArrowDownRight size={20} aria-hidden="true" />
              </a>
            </div>
            <CirclePlus size={24} strokeWidth={1} className="hero-crosshair" aria-hidden="true" />
            <div className="hero-caption micro"><span /> ELECTRIC LIME</div>
          </div>
        </section>

        <div className="flavor-strip" aria-hidden="true">
          <div className="flavor-strip-track">
            {[0, 1, 2, 3].map((group) => (
              <div className="flavor-strip-group" key={group}>
                {flavors.map(({ name }) => <span key={name}><Asterisk size={21} strokeWidth={2.6} />{name}</span>)}
              </div>
            ))}
          </div>
        </div>

        <section className="flavors site-wrap" id="flavors" aria-labelledby="flavors-title">
          <div className="section-heading flex items-end justify-between gap-4">
            <h2 className="display section-title" id="flavors-title">Pick your flavor.</h2>
            <ArrowDownRight className="section-arrow hidden sm:block" size={48} strokeWidth={1.45} aria-hidden="true" />
          </div>
          <div className="flavor-grid grid" style={{ '--flavor-color': flavor.color } as CSSProperties}>
            <div className="flavor-stage relative isolate overflow-hidden" ref={stage}>
              <div className="stage-frame">
                <AnimatePresence initial={false}>
                  <motion.div key={flavor.name} className="stage-image"
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.25 }}>
                    <Image className="flavor-photo" src={flavor.image} alt={`${flavor.name} ZEST water bottle`} fill
                      sizes="(max-width: 800px) 96vw, 56vw" />
                  </motion.div>
                </AnimatePresence>
              </div>
              {glintsRequested && <PhotoGlints />}
              <span className="stage-corner stage-corner--tl" aria-hidden="true" />
              <span className="stage-corner stage-corner--br" aria-hidden="true" />
              <div className="stage-count micro" aria-hidden="true">0{flavorIndex + 1} <span>/</span> 0{flavors.length}</div>
            </div>

            <div className="flavor-panel flex flex-col justify-center">
              <div className="flavor-label micro"><Zap size={15} fill="currentColor" aria-hidden="true" /> Citrus water</div>
              <div className="flavor-details" aria-live="polite" aria-atomic="true">
                <AnimatePresence initial={false} mode="wait">
                  <motion.div key={flavor.name}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
                    transition={{ duration: reducedMotion ? 0 : 0.17 }}>
                    <h3 className="display flavor-title">{flavor.name}</h3>
                    <p>{flavor.description}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flavor-options grid" role="group" aria-label="Choose a flavor">
                {flavors.map((option, index) => (
                  <button
                    key={option.name}
                    type="button"
                    className="flavor-option flex items-center"
                    aria-pressed={index === flavorIndex}
                    onClick={() => setFlavorIndex(index)}
                  >
                    <span className="flavor-dot" style={{ backgroundColor: option.color }} />
                    <span>{option.name}</span>
                    <ArrowRight size={17} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="lineup" className="lineup site-wrap" aria-labelledby="lineup-title">
          <div className="lineup-card relative isolate grid overflow-hidden">
            <div className="lineup-art relative overflow-hidden">
              <Image className="lineup-photo" src={lineupImage} alt="The Electric Lime, Orange Rush, and Blue Razz bottles on ice" fill sizes="(max-width: 800px) 100vw, 58vw" />
            </div>
            <div className="lineup-copy relative flex flex-col items-start justify-center">
              <h2 className="display lineup-title" id="lineup-title">Three ways<br />to <em>chill.</em></h2>
              <p>Lime, orange, and blue raspberry. Find your favorite, then put it on ice.</p>
              <a className="button button--lime" href="#flavors">Find your flavor <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-wrap footer-inner flex items-center justify-between gap-4">
          <Wordmark footer />
          <span className="footer-label micro">ZEST™ CITRUS WATER</span>
          <a className="back-link micro flex items-center gap-2" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}
