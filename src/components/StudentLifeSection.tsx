import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { STUDENT_LIFE_PHOTOS } from '../data/schoolData';
import { SafeImage } from './BrandAssets';

interface StudentLifeSectionProps {
  onOpenLightbox: (index: number) => void;
  isModalOpen: boolean;
}

const SLIDE_SPEED = 0.55; // px per frame

export function StudentLifeSection({ onOpenLightbox, isModalOpen }: StudentLifeSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [centeredIdx, setCenteredIdx] = useState(1);

  const dragStateRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const sectionVisibleRef = useRef(false);
  const lastCenteredRef = useRef(1);
  const cardNodesRef = useRef<HTMLElement[]>([]);

  const cards = [...STUDENT_LIFE_PHOTOS, ...STUDENT_LIFE_PHOTOS];

  const updateVisualFocus = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const halfSetWidth = track.scrollWidth / 2;

    if (halfSetWidth > 0 && progressRef.current) {
      const normalized = ((track.scrollLeft % halfSetWidth) + halfSetWidth) % halfSetWidth;
      const pct = (normalized / halfSetWidth) * 200;
      progressRef.current.style.transform = `translate3d(${pct.toFixed(2)}%, 0, 0)`;
    }

    if (cardNodesRef.current.length === 0) {
      cardNodesRef.current = Array.from(track.querySelectorAll<HTMLElement>('.student-photo-card'));
    }
    const cardNodes = cardNodesRef.current;
    let bestIdx = 0;
    let bestDist = Infinity;
    const invSpan = 1 / Math.max(1, rect.width * 0.6);

    // Batch reads first to avoid interleaved read/write layout thrashing
    const norms: number[] = new Array(cardNodes.length);
    for (let i = 0; i < cardNodes.length; i++) {
      const cRect = cardNodes[i].getBoundingClientRect();
      const dist = cRect.left + cRect.width / 2 - center;
      const absDist = Math.abs(dist);
      if (absDist < bestDist) {
        bestDist = absDist;
        bestIdx = i;
      }
      norms[i] = Math.max(-1, Math.min(1, dist * invSpan));
    }

    // Then batch style writes
    for (let i = 0; i < cardNodes.length; i++) {
      cardNodes[i].style.setProperty('--card-img-x', `${(norms[i] * 5.5).toFixed(2)}%`);
    }

    if (lastCenteredRef.current !== bestIdx) {
      lastCenteredRef.current = bestIdx;
      setCenteredIdx(bestIdx);
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    cardNodesRef.current = Array.from(track.querySelectorAll<HTMLElement>('.student-photo-card'));

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldGlide = autoPlay && !isHovered && !isDragging && !isModalOpen && !reduced;

    let rafId = 0;
    let scrollRafId = 0;

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (!sectionVisibleRef.current || !shouldGlide) {
        rafId = 0;
        return;
      }
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        let nextScroll = track.scrollLeft + SLIDE_SPEED;
        if (nextScroll >= halfWidth) {
          nextScroll -= halfWidth;
        }
        track.scrollLeft = nextScroll;
      }
      updateVisualFocus();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && sectionVisibleRef.current && shouldGlide) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onTrackScroll = () => {
      if (!sectionVisibleRef.current || rafId || scrollRafId) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = 0;
        updateVisualFocus();
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          sectionVisibleRef.current = e.isIntersecting;
          if (e.isIntersecting) {
            updateVisualFocus();
            startLoop();
          } else {
            stopLoop();
          }
        });
      },
      { threshold: 0.04 }
    );
    io.observe(track);
    track.addEventListener('scroll', onTrackScroll, { passive: true });
    startLoop();

    return () => {
      io.disconnect();
      track.removeEventListener('scroll', onTrackScroll);
      stopLoop();
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
    };
  }, [autoPlay, isHovered, isDragging, isModalOpen, updateVisualFocus]);

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>('.student-photo-card');
    const step = (firstCard ? firstCard.offsetWidth + 20 : 320) * dir;
    const halfWidth = track.scrollWidth / 2;
    let target = track.scrollLeft + step;
    if (dir === -1 && target < 0 && halfWidth > 0) {
      track.scrollLeft = track.scrollLeft + halfWidth;
      target = track.scrollLeft + step;
    } else if (dir === 1 && target >= halfWidth && halfWidth > 0) {
      track.scrollLeft = track.scrollLeft - halfWidth;
      target = track.scrollLeft + step;
    }
    track.scrollTo({ left: target, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || e.pointerType === 'touch') return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) dragStateRef.current.moved = true;
    track.scrollLeft = dragStateRef.current.startScroll - dx;
  };

  const endDrag = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 60);
  };

  const handleCardClick = (baseIdx: number) => {
    if (dragStateRef.current.moved) return;
    onOpenLightbox(baseIdx);
  };

  return (
    <section id="student-life" className="section-anchor">
      <div className="container">
        <span
          className="section-eyebrow glass-clear"
          style={{ color: '#007AFF' }}
          data-reveal="fade-in"
        >
          06 · Co-Curricular Life
        </span>
        <h2 className="section-heading kinetic-heading" data-kinetic-reveal>
          Leadership, Discipline and Creative Expression
        </h2>
        <p className="section-lead" data-reveal="fade-up">
          Education extends beyond textbooks. Select any photograph to open the lightbox viewer.
        </p>

        <div
          className="student-gallery-carousel-wrapper"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            endDrag();
          }}
        >
          <button
            type="button"
            className="gallery-nav-btn prev-btn"
            aria-label="Scroll gallery left"
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeft size={20} strokeWidth={2.4} />
          </button>

          <div
            ref={trackRef}
            className={`student-gallery-track${isDragging ? ' is-dragging' : ''}${autoPlay && !isHovered && !isDragging ? ' is-auto-gliding' : ''}`}
            tabIndex={0}
            aria-label="Student life photo carousel"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') scrollByCard(-1);
              if (e.key === 'ArrowRight') scrollByCard(1);
            }}
          >
            {cards.map((photo, idx) => {
              const baseIdx = idx % STUDENT_LIFE_PHOTOS.length;
              const isClone = idx >= STUDENT_LIFE_PHOTOS.length;
              return (
                <article
                  key={`${photo.badge}-${idx}`}
                  role="button"
                  tabIndex={isClone ? -1 : 0}
                  aria-hidden={isClone ? true : undefined}
                  aria-label={`View ${photo.badge} in lightbox`}
                  className={`student-photo-card surface-crisp${centeredIdx === idx ? ' is-centered' : ''}`}
                  onClick={() => handleCardClick(baseIdx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenLightbox(baseIdx);
                    }
                  }}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.caption}
                    className="student-photo-img"
                    style={{ objectPosition: photo.position }}
                    loading="lazy"
                    decoding="async"
                    fallbackTitle={photo.badge}
                  />
                  <div className="student-photo-badge">
                    <span>{photo.badge}</span>
                    <span className="view-indicator">
                      <Expand size={13} strokeWidth={2.4} aria-hidden="true" /> View
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="gallery-nav-btn next-btn"
            aria-label="Scroll gallery right"
            onClick={() => scrollByCard(1)}
          >
            <ChevronRight size={20} strokeWidth={2.4} />
          </button>

          <div className="student-gallery-controls">
            <div className="student-gallery-progress-wrap" aria-hidden="true">
              <div ref={progressRef} className="student-gallery-progress-bar" />
            </div>
            <button
              type="button"
              className={`gallery-auto-pill${!autoPlay ? ' is-paused' : ''}`}
              aria-label={autoPlay ? 'Pause automatic gallery slide' : 'Resume automatic gallery slide'}
              aria-pressed={autoPlay}
              onClick={() => setAutoPlay((v) => !v)}
            >
              <span className="gallery-auto-dot" aria-hidden="true" />
              {autoPlay ? 'Auto Slide' : 'Paused'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PhotoLightboxModalProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export function PhotoLightboxModal({ activeIndex, onClose, onChangeIndex }: PhotoLightboxModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % STUDENT_LIFE_PHOTOS.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + STUDENT_LIFE_PHOTOS.length) % STUDENT_LIFE_PHOTOS.length);
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onClose, onChangeIndex]);

  const photo = activeIndex !== null ? STUDENT_LIFE_PHOTOS[activeIndex] : null;

  return (
    <div
      id="photo-lightbox-modal"
      ref={modalRef}
      className={activeIndex !== null ? 'active' : ''}
      role="dialog"
      aria-modal="true"
      aria-hidden={activeIndex === null}
      aria-label="Student life photograph viewer"
    >
      <div className="lightbox-backdrop" onClick={onClose} />
      {photo && activeIndex !== null && (
        <div className="lightbox-content-box glass-frosted">
          <span className="lightbox-counter-badge">
            {activeIndex + 1} of {STUDENT_LIFE_PHOTOS.length}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox-close-btn"
            aria-label="Close photo viewer"
            onClick={onClose}
          >
            <X size={20} strokeWidth={2.4} />
          </button>

          <div className="lightbox-img-wrap">
            <button
              type="button"
              className="lightbox-nav-btn lightbox-prev-btn"
              aria-label="Previous photograph"
              onClick={() => onChangeIndex((activeIndex - 1 + STUDENT_LIFE_PHOTOS.length) % STUDENT_LIFE_PHOTOS.length)}
            >
              <ChevronLeft size={22} strokeWidth={2.4} />
            </button>
            <SafeImage
              src={photo.src}
              alt={photo.caption}
              className="lightbox-view-img"
              fallbackTitle={photo.badge}
            />
            <button
              type="button"
              className="lightbox-nav-btn lightbox-next-btn"
              aria-label="Next photograph"
              onClick={() => onChangeIndex((activeIndex + 1) % STUDENT_LIFE_PHOTOS.length)}
            >
              <ChevronRight size={22} strokeWidth={2.4} />
            </button>
          </div>

          <div className="lightbox-caption-area">
            <h3 className="lightbox-caption-title">{photo.caption}</h3>
            <p className="lightbox-caption-desc">{photo.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
}
