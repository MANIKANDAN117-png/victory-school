import React, { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { ACADEMIC_STAGES } from '../data/schoolData';
import { SafeImage } from './BrandAssets';

interface AcademicsSectionProps {
  activeStage: number;
  onSelectStage: (idx: number, scrollIntoView?: boolean) => void;
}

export function AcademicsSection({ activeStage, onSelectStage }: AcademicsSectionProps) {
  const [captionChanging, setCaptionChanging] = useState(false);

  useEffect(() => {
    setCaptionChanging(true);
    const t = window.setTimeout(() => setCaptionChanging(false), 180);
    return () => window.clearTimeout(t);
  }, [activeStage]);

  const current = ACADEMIC_STAGES[activeStage] ?? ACADEMIC_STAGES[0];
  const fillPercent = `${((activeStage + 1) / ACADEMIC_STAGES.length) * 100}%`;

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLElement>, idx: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectStage(idx, true);
    }
  };

  return (
    <section id="academics" className="section-anchor">
      <div className="container">
        <span
          className="section-eyebrow glass-clear"
          style={{ color: '#D97706' }}
          data-reveal="fade-in"
        >
          04 · Academic Pathways
        </span>
        <h2 className="section-heading kinetic-heading" data-kinetic-reveal>
          Structured Learning From Foundations to Higher Secondary
        </h2>
        <p className="section-lead" data-reveal="fade-up">
          Five distinct academic stages guide students from joyful early discovery in Kindergarten through analytical readiness in Classes XI &amp; XII.
        </p>

        <div className="academics-editorial-grid">
          {/* Desktop Sticky Photo Stage */}
          <div className="academics-sticky-col" aria-live="polite">
            <div className="academics-sticky-frame surface-crisp">
              <div className="academics-step-rail" aria-hidden="true">
                <div
                  id="academicsStepRailFill"
                  className="academics-step-rail-fill"
                  style={{
                    height: fillPercent,
                    background: current.gradient,
                  }}
                />
              </div>

              <div className="academics-frame-inner">
                {ACADEMIC_STAGES.map((stage, idx) => (
                  <SafeImage
                    key={stage.num}
                    src={stage.photo}
                    alt={stage.alt}
                    className={`academics-frame-layer${idx === activeStage ? ' is-active' : ''}`}
                    style={{ objectPosition: stage.position }}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    fallbackTitle={stage.caption}
                  />
                ))}

                <div className="academics-stage-tag" id="academicsStageTag">
                  {current.badge}
                </div>

                <div className="academics-indicator-dots" role="tablist" aria-label="Academic stage selector">
                  {ACADEMIC_STAGES.map((stage, idx) => (
                    <button
                      key={stage.num}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeStage}
                      aria-label={`View ${stage.stageBadge}`}
                      className={`academics-dot${idx === activeStage ? ' is-active' : ''}`}
                      onClick={() => onSelectStage(idx, true)}
                    />
                  ))}
                </div>

                <div className={`academics-caption-pill${captionChanging ? ' is-changing' : ''}`}>
                  <BookOpen size={16} strokeWidth={2.2} color={current.accent} aria-hidden="true" />
                  <span>{current.caption}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Story Blocks Column */}
          <div className="academics-stories-col">
            {ACADEMIC_STAGES.map((stage, idx) => (
              <article
                key={stage.num}
                id={`academic-story-${idx}`}
                data-story-index={idx}
                tabIndex={0}
                className={`academic-story-block surface-crisp${idx === activeStage ? ' is-active' : ''}`}
                onClick={() => onSelectStage(idx, false)}
                onKeyDown={(e) => handleCardKeyDown(e, idx)}
                aria-current={idx === activeStage ? 'step' : undefined}
              >
                <div className="story-stage-header">
                  <span className="story-stage-badge">
                    <span className="story-badge-num">{stage.num}</span>
                    {stage.stageBadge}
                  </span>
                  <span className="story-grade-span">{stage.grades}</span>
                </div>

                <h3 className="story-headline">{stage.headline}</h3>

                {/* Mobile Inline Photo */}
                <div className="mobile-story-photo">
                  <SafeImage
                    src={stage.photo}
                    alt={stage.alt}
                    style={{ objectPosition: stage.position }}
                    loading="lazy"
                    decoding="async"
                    fallbackTitle={stage.mobileCaption}
                  />
                  <span className="mobile-stage-chip">Stage {stage.num} · {stage.grades}</span>
                  <div className="mobile-photo-caption">{stage.mobileCaption}</div>
                </div>

                <p className="story-prose">{stage.prose}</p>

                <div className="story-pillar-grid">
                  {stage.pillars.map((pillar) => (
                    <div key={pillar} className="story-pillar-tag">
                      <CheckCircle2 size={13} strokeWidth={2.4} aria-hidden="true" />
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
