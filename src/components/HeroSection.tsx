import { useState } from 'react';
import { ArrowRight, ChevronDown, GraduationCap } from 'lucide-react';
import { HERO_TICKER_ITEMS, IMAGES } from '../data/schoolData';
import { SafeImage, SunlitFoliageLeft } from './BrandAssets';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [tickerIdx, setTickerIdx] = useState(0);

  const cycleTicker = () => {
    setTickerIdx((prev) => (prev + 1) % HERO_TICKER_ITEMS.length);
  };

  return (
    <section id="home" className="hero-fullscreen-viewport" aria-label="Hero Section">
      <div className="hero-fullbleed-backdrop" aria-hidden="true">
        <div className="hero-photo-picture">
          <SafeImage
            src={IMAGES.heroUnderBlueSkies}
            alt="Victory Matriculation Higher Secondary School Campus Building"
            className="hero-fullbleed-img"
            style={{ objectPosition: 'center 28%' }}
            fallbackTitle="Victory Campus"
            loading="eager"
          />
        </div>
        <div className="hero-bottom-transition-layer" />
      </div>

      {/* Sunlit foliage framing (SVG fallback because foliage-left-clean.png is not in public/assets) */}
      <SunlitFoliageLeft className="hero-corner-foliage foliage-top-left" />

      <div className="hero-content-plane">
        <div className="hero-sky-block">
          <div className="hero-welcome-pill" data-reveal="fade-in">
            <span>Welcome to Victory</span>
          </div>

          <div className="hero-split-row">
            <h1 className="hero-headline" data-kinetic-reveal>
              A Place to Learn,<br />
              Explore and Grow.
            </h1>

            <div className="hero-vertical-divider" data-reveal="fade-in" />

            <p className="hero-supporting-text" data-reveal="fade-up">
              Nurturing knowledge, character and leadership for a brighter tomorrow.
            </p>
          </div>

          <div className="hero-cta-bar" data-reveal="fade-up">
            <a
              href="#about"
              id="heroPrimaryCta"
              className="btn-hero-primary glass-specular"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
            >
              <span>Explore Our School</span>
              <ArrowRight size={16} strokeWidth={2.5} />
            </a>
            <a
              href="#admissions"
              className="btn-hero-secondary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('admissions');
              }}
            >
              <GraduationCap size={18} color="#0066FF" strokeWidth={2.2} />
              <span>Admissions</span>
            </a>
          </div>

          {/* Mobile & Tablet Interactive Highlights Ticker */}
          <div
            className="hero-mobile-ticker"
            id="heroMobileTicker"
            role="button"
            aria-label="Cycle School Highlights"
            tabIndex={0}
            onClick={cycleTicker}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                cycleTicker();
              }
            }}
          >
            <div className="ticker-badge" aria-hidden="true">
              <GraduationCap size={14} color="#0066FF" strokeWidth={2.2} />
            </div>
            <div className="ticker-content-track">
              {HERO_TICKER_ITEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`ticker-slide ${idx === tickerIdx ? 'is-active' : ''}`}
                >
                  <span className="ticker-highlight-title">{item.title}</span>
                  <span className="ticker-dot-sep">·</span>
                  <span className="ticker-highlight-sub">{item.sub}</span>
                </div>
              ))}
            </div>
            <div className="ticker-pips-bar" aria-hidden="true">
              {HERO_TICKER_ITEMS.map((_, idx) => (
                <span
                  key={idx}
                  className={`ticker-pip ${idx === tickerIdx ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="hero-bottom-cluster">
          <div
            className="hero-feature-panel glass-frosted glass-specular"
            id="heroHighlightsPanel"
            role="region"
            aria-label="School Highlights"
          >
            <div className="feature-highlight-item">
              <h4 className="highlight-title">Quality Education</h4>
              <p className="highlight-desc">Foundational &amp; Higher Secondary</p>
            </div>
            <div className="feature-highlight-item">
              <h4 className="highlight-title">Holistic Growth</h4>
              <p className="highlight-desc">Sports, arts, leadership &amp; values</p>
            </div>
            <div className="feature-highlight-item">
              <h4 className="highlight-title">Faculty &amp; Mentorship</h4>
              <p className="highlight-desc">[Faculty Details Pending Confirmation]</p>
            </div>
            <div className="feature-highlight-item">
              <h4 className="highlight-title">Campus Facilities</h4>
              <p className="highlight-desc">Classrooms &amp; campus grounds [Details Pending]</p>
            </div>
          </div>

          <div className="hero-scroll-cue-wrap">
            <a
              href="#about"
              className="scroll-down-indicator"
              aria-label="Scroll to About Victory School"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
            >
              <ChevronDown size={18} strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
