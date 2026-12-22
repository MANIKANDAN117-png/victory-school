import { useEffect, useRef } from 'react';
import {
  BookOpen,
  GraduationCap,
  Home,
  LayoutGrid,
  MapPin,
  Menu,
  Rocket,
  Search,
  Send,
  Trophy,
  Users,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/schoolData';
import { VictoryCrest } from './BrandAssets';

export function NavIcon({ id }: { id: string }) {
  switch (id) {
    case 'home':
      return <Home strokeWidth={2.2} />;
    case 'about':
      return <Users strokeWidth={2.2} />;
    case 'journey':
      return <Rocket strokeWidth={2.2} />;
    case 'academics':
      return <BookOpen strokeWidth={2.2} />;
    case 'campus':
      return <LayoutGrid strokeWidth={2.2} />;
    case 'student-life':
      return <Trophy strokeWidth={2.2} />;
    case 'admissions':
      return <GraduationCap strokeWidth={2.2} />;
    case 'contact':
    default:
      return <MapPin strokeWidth={2.2} />;
  }
}

interface NavbarProps {
  activeIndex: number;
  onNavigate: (id: string) => void;
  onOpenSearch: () => void;
  onOpenDrawer: () => void;
}

export function Navbar({ activeIndex, onNavigate, onOpenSearch, onOpenDrawer }: NavbarProps) {
  const lensRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const navHighlightIdx = Math.min(Math.max(0, activeIndex), NAV_ITEMS.length - 1);

  const moveLens = (idx: number) => {
    const lens = lensRef.current;
    const target = itemRefs.current[idx];
    if (!lens || !target) return;
    lens.style.transform = `translateX(${target.offsetLeft}px)`;
    lens.style.width = `${target.offsetWidth}px`;
    lens.style.opacity = '1';
  };

  useEffect(() => {
    moveLens(navHighlightIdx);
    const onResize = () => moveLens(navHighlightIdx);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [navHighlightIdx]);

  return (
    <>
      <header className="nav-header" role="banner">
        <div className="nav-bar-cluster">
          <div className="nav-bubble nav-bubble-1" aria-hidden="true" />
          <div className="nav-bubble nav-bubble-2" aria-hidden="true" />
          <div className="nav-bubble nav-bubble-3" aria-hidden="true" />

          <nav className="nav-capsule glass-specular" aria-label="Primary Navigation">
            <a
              href="#home"
              className="nav-brand"
              aria-label="Victory School Home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              <div className="nav-crest-holder">
                <VictoryCrest className="nav-crest-img" alt="Victory Matriculation Higher Secondary School Blue Crest" />
              </div>
              <div className="nav-brand-text">
                <span className="brand-title">Victory Matriculation</span>
                <span className="brand-subtitle">Higher Secondary School</span>
              </div>
            </a>

            <div className="nav-dock-cluster">
              <div className="nav-dock-lens" ref={lensRef} aria-hidden="true" />
              {NAV_ITEMS.map((item, idx) => {
                const isActive = idx === navHighlightIdx;
                const tooltipText =
                  item.id === 'about'
                    ? 'About Us'
                    : item.id === 'student-life'
                    ? 'Student Life'
                    : item.shortLabel;
                return (
                  <a
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    href={`#${item.id}`}
                    className={`nav-tile-item ${isActive ? 'active' : ''}`}
                    data-dest={item.id}
                    aria-current={isActive ? 'location' : undefined}
                    aria-label={item.label}
                    onMouseEnter={() => moveLens(idx)}
                    onMouseLeave={() => moveLens(navHighlightIdx)}
                    onFocus={(e) => {
                      e.currentTarget.classList.add('is-focused');
                      moveLens(idx);
                    }}
                    onBlur={(e) => {
                      e.currentTarget.classList.remove('is-focused');
                      moveLens(navHighlightIdx);
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                  >
                    <div className={`nav-tile-icon ${item.theme}`}>
                      <NavIcon id={item.id} />
                    </div>
                    <div className="nav-tooltip" role="tooltip">
                      {tooltipText}
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="nav-capsule-right-controls">
              <a
                href="#admissions"
                className="btn-enquire-gloss"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('admissions');
                }}
              >
                <Send size={15} strokeWidth={2.2} />
                <span>Enquire</span>
              </a>
            </div>
          </nav>

          <div className="nav-standalone-actions">
            <button
              type="button"
              className="nav-standalone-circle-btn"
              id="desktopSearchBtn"
              aria-label="Search Website"
              onClick={onOpenSearch}
            >
              <Search size={18} strokeWidth={2} />
            </button>
            <button
              type="button"
              className="nav-standalone-circle-btn desktop-menu-toggle"
              id="desktopMenuBtn"
              aria-label="Toggle Quick Navigation"
              onClick={onOpenDrawer}
            >
              <Menu size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      <nav className="mobile-bottom-dock" id="mobileBottomDock" aria-label="Mobile Navigation Dock">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = idx === navHighlightIdx;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`dock-tile-item ${isActive ? 'active' : ''}`}
              data-dest={item.id}
              aria-current={isActive ? 'location' : undefined}
              aria-label={item.label}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              <div className={`dock-tile-icon ${item.theme}`}>
                <NavIcon id={item.id} />
              </div>
              <span className="dock-active-label">{item.shortLabel}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
