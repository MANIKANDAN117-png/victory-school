import React from 'react';
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FOOTER_GALLERY, IMAGES } from '../data/schoolData';
import { SafeImage, VictoryCrest } from './BrandAssets';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    onNavigate(id);
  };

  return (
    <footer id="siteFooter" className="institutional-footer footer-midnight-campus" role="contentinfo">
      <div className="footer-campus-backdrop" aria-hidden="true">
        <div
          id="footerBgParallax"
          className="footer-campus-img-overlay"
          style={{ backgroundImage: `url(${IMAGES.heroUnderBlueSkies})` }}
        />
        <div className="footer-campus-dark-scrim" />
      </div>

      <div className="container footer-content-container">
        {/* Scroll-Driven 6-Tile Campus Photography Strip */}
        <div className="footer-showcase-band" aria-label="Life at Victory Campus Gallery">
          <div className="footer-showcase-head">
            <div className="footer-showcase-badge">
              <span className="footer-showcase-pulse" aria-hidden="true" />
              <span>LIFE AT VICTORY CAMPUS</span>
            </div>
            <span className="footer-showcase-sub">Campus Glimpses · Classrooms, Laboratories &amp; Athletics</span>
          </div>

          <div className="footer-ribbon-viewport">
            <div id="footerRibbonShift" className="footer-ribbon-scroll-shift">
              <div className="footer-ribbon-track" id="footerRibbonTrack">
                {FOOTER_GALLERY.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="footer-photo-tile"
                    aria-label={`Explore ${item.label}`}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.label}
                      className="footer-photo-img"
                      width={196}
                      height={118}
                      loading="lazy"
                      decoding="async"
                      fallbackTitle={item.label}
                    />
                    <span className="footer-photo-caption">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main 4-Column Branded Grid */}
        <div className="footer-midnight-grid">
          {/* Column 1: Victory School Identity */}
          <div className="footer-col footer-col-identity">
            <div className="footer-brand-lockup">
              <div className="footer-crest-medallion">
                <VictoryCrest className="footer-crest-img" alt="Victory Matriculation Higher Secondary School Blue Crest" />
              </div>
              <div className="footer-brand-titles">
                <span className="footer-school-name">Victory Matriculation</span>
                <span className="footer-school-level">Higher Secondary School</span>
              </div>
            </div>
            <p className="footer-intro-text">
              Committed to holistic intellectual development, moral integrity, and student growth in Chinnalapatti, Dindigul District.
            </p>
            <div className="footer-identity-separator" aria-hidden="true" />
          </div>

          {/* Column 2: Explore Navigation */}
          <div className="footer-col footer-col-explore">
            <h4 className="footer-col-heading">Explore</h4>
            <ul className="footer-link-list">
              {[
                { id: 'home', num: '01', label: 'Home' },
                { id: 'about', num: '02', label: 'About Victory' },
                { id: 'journey', num: '03', label: 'Our School Journey' },
                { id: 'academics', num: '04', label: 'Academics' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="footer-nav-link"
                    onClick={(e) => handleLinkClick(e, `#${link.id}`)}
                  >
                    <span className="footer-link-num">{link.num}</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: School Life & Partners */}
          <div className="footer-col footer-col-school-life">
            <h4 className="footer-col-heading">School Life</h4>
            <ul className="footer-link-list">
              {[
                { id: 'campus', num: '05', label: 'Campus & Facilities' },
                { id: 'student-life', num: '06', label: 'Student Life' },
                { id: 'admissions', num: '07', label: 'Admissions' },
                { id: 'contact', num: '08', label: 'Contact & Location' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="footer-nav-link"
                    onClick={(e) => handleLinkClick(e, `#${link.id}`)}
                  >
                    <span className="footer-link-num">{link.num}</span> {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#partners"
                  className="footer-nav-link footer-collab-special-link"
                  onClick={(e) => handleLinkClick(e, '#partners')}
                >
                  <span className="footer-collab-star" aria-hidden="true">•</span> Community Partners
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect Information */}
          <div className="footer-col footer-col-connect">
            <h4 className="footer-col-heading">Connect</h4>
            <div className="footer-contact-panel">
              <div className="footer-contact-items">
                <div className="footer-contact-row">
                  <span className="footer-contact-icon" aria-hidden="true">
                    <MapPin size={14} strokeWidth={2.2} />
                  </span>
                  <div>
                    <strong className="footer-contact-label">Campus Address</strong>
                    <p className="footer-contact-value">Chinnalapatti, Dindigul District, Tamil Nadu [Pincode Pending Confirmation]</p>
                  </div>
                </div>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon" aria-hidden="true">
                    <Phone size={14} strokeWidth={2.2} />
                  </span>
                  <div>
                    <strong className="footer-contact-label">Official Phone</strong>
                    <p className="footer-contact-value">[Pending School Confirmation]</p>
                  </div>
                </div>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon" aria-hidden="true">
                    <Mail size={14} strokeWidth={2.2} />
                  </span>
                  <div>
                    <strong className="footer-contact-label">Official Email</strong>
                    <p className="footer-contact-value">[Pending School Confirmation]</p>
                  </div>
                </div>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon" aria-hidden="true">
                    <Clock size={14} strokeWidth={2.2} />
                  </span>
                  <div>
                    <strong className="footer-contact-label">Campus Hours</strong>
                    <p className="footer-contact-value">[Hours Pending Confirmation]</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Illuminated Horizon Separator */}
        <div className="footer-horizon-divider" aria-hidden="true">
          <div id="footerHorizonLine" className="footer-horizon-line" />
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            <span>© Victory Matriculation Higher Secondary School. All Rights Reserved.</span>
          </div>
          <div className="footer-bottom-right">
            <span className="footer-tagline">Chinnalapatti, Dindigul District, Tamil Nadu</span>
            <button
              type="button"
              id="footerBackToTop"
              className="footer-top-btn"
              onClick={() => onNavigate('home')}
              aria-label="Scroll back to top of page"
            >
              <ArrowUp size={13} strokeWidth={2.5} aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
