import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="section-anchor">
      <div className="container">
        <div className="section-eyebrow glass-clear" style={{ color: '#2563EB' }} data-reveal="fade-in">
          <span>08 · Contact &amp; Location</span>
        </div>

        <h2 className="section-heading kinetic-heading" data-kinetic-reveal>
          Visit Our Campus in Chinnalapatti, Dindigul
        </h2>
        <p className="section-lead" data-reveal="fade-up">
          We invite parents and prospective students to visit our campus and meet our faculty.
        </p>

        <div className="contact-grid">
          <div className="contact-info-card surface-crisp" data-reveal="fade-up">
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 20, color: 'var(--primary)' }}>
              Campus Administration
            </h3>

            <div className="contact-detail-row">
              <div className="contact-icon-bubble" aria-hidden="true">
                <MapPin size={16} strokeWidth={2.2} />
              </div>
              <div>
                <strong style={{ color: 'var(--primary)', display: 'block', fontSize: '0.95rem', marginBottom: 2 }}>
                  Campus Address
                </strong>
                <p style={{ color: 'var(--secondary)', fontSize: '0.88rem', lineHeight: 1.5, margin: 0 }}>
                  Chinnalapatti, Dindigul District, Tamil Nadu{' '}
                  <span style={{ fontSize: '0.78rem', color: '#4A5873' }}>[Pincode Pending Confirmation]</span>
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <div className="contact-icon-bubble" aria-hidden="true">
                <Phone size={16} strokeWidth={2.2} />
              </div>
              <div>
                <strong style={{ color: 'var(--primary)', display: 'block', fontSize: '0.95rem', marginBottom: 2 }}>
                  Admissions &amp; Office Phone
                </strong>
                <p style={{ color: 'var(--secondary)', fontSize: '0.88rem', lineHeight: 1.5, margin: 0 }}>
                  <span style={{ fontWeight: 600, color: 'var(--primary)' }}>[Pending School Confirmation]</span>{' '}
                  &nbsp;·&nbsp;{' '}
                  <span style={{ fontSize: '0.78rem', color: '#4A5873' }}>[Placeholder — To be supplied by school office]</span>
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <div className="contact-icon-bubble" aria-hidden="true">
                <Mail size={16} strokeWidth={2.2} />
              </div>
              <div>
                <strong style={{ color: 'var(--primary)', display: 'block', fontSize: '0.95rem', marginBottom: 2 }}>
                  Official Admissions Email
                </strong>
                <p style={{ color: 'var(--secondary)', fontSize: '0.88rem', lineHeight: 1.5, margin: 0 }}>
                  <span style={{ fontWeight: 600, color: 'var(--primary)' }}>[admissions@example.edu — Placeholder]</span>{' '}
                  &nbsp;·&nbsp;{' '}
                  <span style={{ fontSize: '0.78rem', color: '#4A5873' }}>[Official Email Pending Confirmation]</span>
                </p>
              </div>
            </div>

            <div className="contact-detail-row" style={{ marginBottom: 0 }}>
              <div className="contact-icon-bubble" aria-hidden="true">
                <Clock size={16} strokeWidth={2.2} />
              </div>
              <div>
                <strong style={{ color: 'var(--primary)', display: 'block', fontSize: '0.95rem', marginBottom: 2 }}>
                  Visiting &amp; Enquiry Hours
                </strong>
                <p style={{ color: 'var(--secondary)', fontSize: '0.88rem', lineHeight: 1.5, margin: 0 }}>
                  [Visiting Hours Pending School Confirmation]
                </p>
              </div>
            </div>
          </div>

          <div className="campus-vector-map glass-regular" data-reveal-img>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 6, color: 'var(--primary)' }}>
              Campus Location
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--secondary)', marginBottom: 16 }}>
              Chinnalapatti, Dindigul District, Tamil Nadu · Coordinates Pending Confirmation
            </p>
            <div className="campus-map-curtain">
              <MapPin size={26} strokeWidth={2} color="#93C5FD" aria-hidden="true" />
              <span style={{ fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.3px' }}>
                Victory Matriculation Campus
              </span>
              <span style={{ fontSize: '0.8rem', color: '#CBD5E1' }}>
                Chinnalapatti, Dindigul District, Tamil Nadu
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
