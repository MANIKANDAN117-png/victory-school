import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { BOOK_CHAPTERS } from '../data/schoolData';
import { SafeImage, VictoryCrest } from './BrandAssets';

interface JourneyBookSectionProps {
  activeChapter: number;
  onSelectChapter: (chapterIdx: number) => void;
}

const CHAPTER_LABELS = ['Cover', '01', '02', '03', '04', '05'];

export function JourneyBookSection({ activeChapter, onSelectChapter }: JourneyBookSectionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartTimeRef = useRef<number>(0);
  const [focusedBtn, setFocusedBtn] = useState(false);

  const handleStep = (delta: number) => {
    const next = Math.max(0, Math.min(5, activeChapter + delta));
    onSelectChapter(next);
  };

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartXRef.current = e.touches[0].clientX;
        touchStartYRef.current = e.touches[0].clientY;
        touchStartTimeRef.current = Date.now();
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (
        touchStartXRef.current === null ||
        touchStartYRef.current === null ||
        e.changedTouches.length !== 1
      ) {
        return;
      }
      const dx = e.changedTouches[0].clientX - touchStartXRef.current;
      const dy = e.changedTouches[0].clientY - touchStartYRef.current;
      const dt = Date.now() - touchStartTimeRef.current;
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      if (dt < 800 && Math.abs(dx) >= 34 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (dx < 0) {
          onSelectChapter(Math.min(5, activeChapter + 1));
        } else {
          onSelectChapter(Math.max(0, activeChapter - 1));
        }
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeChapter, onSelectChapter]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1);
    }
  };

  const finalChapter = BOOK_CHAPTERS[4];

  return (
    <section id="journey" className="section-anchor" aria-label="Our School Journey">
      <div id="journeyBookPinWrap" className="journey-book-pin-wrapper">
        <div className="journey-book-sticky">
          <div className="journey-book-header">
            <span
              className="section-eyebrow glass-clear"
              style={{ color: '#0284C7' }}
            >
              03 · Our School Journey
            </span>
            <h2 className="journey-book-heading kinetic-heading" data-kinetic-reveal>
              A Chronicle From Kindergarten to Higher Secondary
            </h2>
          </div>

          <div
            id="journeyBookStage"
            ref={stageRef}
            className="journey-book-stage"
            tabIndex={0}
            role="region"
            aria-label="Interactive 3D school journey book. Use left and right arrow keys or scroll to turn pages."
            onKeyDown={handleKeyDown}
            onFocus={() => setFocusedBtn(true)}
            onBlur={() => setFocusedBtn(false)}
          >
            <div id="bookFloorShadow" className="book-floor-shadow" aria-hidden="true" />

            <div id="bookFloatCarrier" className="book-float-carrier">
              <div id="bookRig" className="book-3d-rig">
                {/* Hardcover back casing & page block thickness */}
                <div className="book-hardcover-casing" aria-hidden="true">
                  <div className="book-spine-bridge" />
                  <div className="book-page-stack-right" />
                </div>

                {/* Base right page: Chapter 05 photo (revealed once Leaf 4 turns) */}
                <div className="book-base-right-page book-paper-page book-page-right" aria-hidden={activeChapter < 5}>
                  <div className="page-inner-frame" aria-hidden="true" />
                  <div className="page-photo-frame">
                    <SafeImage
                      src={finalChapter.photo}
                      alt={finalChapter.alt}
                      className="page-photo-img"
                      style={{ objectPosition: finalChapter.position }}
                      loading="eager"
                      decoding="async"
                      fallbackTitle={finalChapter.caption}
                    />
                  </div>
                  <div className="page-photo-caption">{finalChapter.caption}</div>
                  <div className="page-folio-footer">
                    <span>OUR SCHOOL JOURNEY</span>
                    <span>·</span>
                    <span>05</span>
                  </div>
                </div>

                {/* Leaf 4: Front = Ch 04 photo | Back = Ch 05 text */}
                <div id="bookLeaf4" className="book-sheet" style={{ zIndex: 21, transform: 'translateZ(0px) rotateY(0deg)' }}>
                  <div className="sheet-face sheet-face-front book-paper-page book-page-right">
                    <div className="page-inner-frame" aria-hidden="true" />
                    <div className="page-photo-frame">
                      <SafeImage
                        src={BOOK_CHAPTERS[3].photo}
                        alt={BOOK_CHAPTERS[3].alt}
                        className="page-photo-img"
                        style={{ objectPosition: BOOK_CHAPTERS[3].position }}
                        loading="eager"
                        decoding="async"
                        fallbackTitle={BOOK_CHAPTERS[3].caption}
                      />
                    </div>
                    <div className="page-photo-caption">{BOOK_CHAPTERS[3].caption}</div>
                    <div className="page-folio-footer">
                      <span>OUR SCHOOL JOURNEY</span>
                      <span>·</span>
                      <span>04</span>
                    </div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                  <div className="sheet-face sheet-face-back book-paper-page book-page-left">
                    <div className="page-inner-frame" aria-hidden="true" />
                    <div className="page-crest-watermark" aria-hidden="true">
                      <VictoryCrest className="w-full h-full" alt="" />
                    </div>
                    <div className="page-chapter-meta">{BOOK_CHAPTERS[4].chapterLabel}</div>
                    <div className="page-left-body">
                      <h3 className="page-stage-title">{BOOK_CHAPTERS[4].title}</h3>
                      <span className="page-class-range">{BOOK_CHAPTERS[4].classes}</span>
                      <div className="page-ornament-rule" aria-hidden="true">◆</div>
                      <p className="page-stage-quote">{BOOK_CHAPTERS[4].quote}</p>
                    </div>
                    <div className="page-folio-footer">
                      <span>{BOOK_CHAPTERS[4].num}</span>
                    </div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                </div>

                {/* Leaf 3: Front = Ch 03 photo | Back = Ch 04 text */}
                <div id="bookLeaf3" className="book-sheet" style={{ zIndex: 22, transform: 'translateZ(3px) rotateY(0deg)' }}>
                  <div className="sheet-face sheet-face-front book-paper-page book-page-right">
                    <div className="page-inner-frame" aria-hidden="true" />
                    <div className="page-photo-frame">
                      <SafeImage
                        src={BOOK_CHAPTERS[2].photo}
                        alt={BOOK_CHAPTERS[2].alt}
                        className="page-photo-img"
                        style={{ objectPosition: BOOK_CHAPTERS[2].position }}
                        loading="eager"
                        decoding="async"
                        fallbackTitle={BOOK_CHAPTERS[2].caption}
                      />
                    </div>
                    <div className="page-photo-caption">{BOOK_CHAPTERS[2].caption}</div>
                    <div className="page-folio-footer">
                      <span>OUR SCHOOL JOURNEY</span>
                      <span>·</span>
                      <span>03</span>
                    </div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                  <div className="sheet-face sheet-face-back book-paper-page book-page-left">
                    <div className="page-inner-frame" aria-hidden="true" />
                    <div className="page-crest-watermark" aria-hidden="true">
                      <VictoryCrest className="w-full h-full" alt="" />
                    </div>
                    <div className="page-chapter-meta">{BOOK_CHAPTERS[3].chapterLabel}</div>
                    <div className="page-left-body">
                      <h3 className="page-stage-title">{BOOK_CHAPTERS[3].title}</h3>
                      <span className="page-class-range">{BOOK_CHAPTERS[3].classes}</span>
                      <div className="page-ornament-rule" aria-hidden="true">◆</div>
                      <p className="page-stage-quote">{BOOK_CHAPTERS[3].quote}</p>
                    </div>
                    <div className="page-folio-footer">
                      <span>{BOOK_CHAPTERS[3].num}</span>
                    </div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                </div>

                {/* Leaf 2: Front = Ch 02 photo | Back = Ch 03 text */}
                <div id="bookLeaf2" className="book-sheet" style={{ zIndex: 23, transform: 'translateZ(6px) rotateY(0deg)' }}>
                  <div className="sheet-face sheet-face-front book-paper-page book-page-right">
                    <div className="page-inner-frame" aria-hidden="true" />
                    <div className="page-photo-frame">
                      <SafeImage
                        src={BOOK_CHAPTERS[1].photo}
                        alt={BOOK_CHAPTERS[1].alt}
                        className="page-photo-img"
                        style={{ objectPosition: BOOK_CHAPTERS[1].position }}
                        loading="eager"
                        decoding="async"
                        fallbackTitle={BOOK_CHAPTERS[1].caption}
                      />
                    </div>
                    <div className="page-photo-caption">{BOOK_CHAPTERS[1].caption}</div>
                    <div className="page-folio-footer">
                      <span>OUR SCHOOL JOURNEY</span>
                      <span>·</span>
                      <span>02</span>
                    </div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                  <div className="sheet-face sheet-face-back book-paper-page book-page-left">
                    <div className="page-inner-frame" aria-hidden="true" />
                    <div className="page-crest-watermark" aria-hidden="true">
                      <VictoryCrest className="w-full h-full" alt="" />
                    </div>
                    <div className="page-chapter-meta">{BOOK_CHAPTERS[2].chapterLabel}</div>
                    <div className="page-left-body">
                      <h3 className="page-stage-title">{BOOK_CHAPTERS[2].title}</h3>
                      <span className="page-class-range">{BOOK_CHAPTERS[2].classes}</span>
                      <div className="page-ornament-rule" aria-hidden="true">◆</div>
                      <p className="page-stage-quote">{BOOK_CHAPTERS[2].quote}</p>
                    </div>
                    <div className="page-folio-footer">
                      <span>{BOOK_CHAPTERS[2].num}</span>
                    </div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                </div>

                {/* Leaf 1: Front = Ch 01 photo | Back = Ch 02 text */}
                <div id="bookLeaf1" className="book-sheet" style={{ zIndex: 24, transform: 'translateZ(9px) rotateY(0deg)' }}>
                  <div className="sheet-face sheet-face-front book-paper-page book-page-right">
                    <div className="page-inner-frame" aria-hidden="true" />
                    <div className="page-photo-frame">
                      <SafeImage
                        src={BOOK_CHAPTERS[0].photo}
                        alt={BOOK_CHAPTERS[0].alt}
                        className="page-photo-img"
                        style={{ objectPosition: BOOK_CHAPTERS[0].position }}
                        loading="eager"
                        decoding="async"
                        fallbackTitle={BOOK_CHAPTERS[0].caption}
                      />
                    </div>
                    <div className="page-photo-caption">{BOOK_CHAPTERS[0].caption}</div>
                    <div className="page-folio-footer">
                      <span>OUR SCHOOL JOURNEY</span>
                      <span>·</span>
                      <span>01</span>
                    </div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                  <div className="sheet-face sheet-face-back book-paper-page book-page-left">
                    <div className="page-inner-frame" aria-hidden="true" />
                    <div className="page-crest-watermark" aria-hidden="true">
                      <VictoryCrest className="w-full h-full" alt="" />
                    </div>
                    <div className="page-chapter-meta">{BOOK_CHAPTERS[1].chapterLabel}</div>
                    <div className="page-left-body">
                      <h3 className="page-stage-title">{BOOK_CHAPTERS[1].title}</h3>
                      <span className="page-class-range">{BOOK_CHAPTERS[1].classes}</span>
                      <div className="page-ornament-rule" aria-hidden="true">◆</div>
                      <p className="page-stage-quote">{BOOK_CHAPTERS[1].quote}</p>
                    </div>
                    <div className="page-folio-footer">
                      <span>{BOOK_CHAPTERS[1].num}</span>
                    </div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                </div>

                {/* Leaf 0: Front = Navy Hardcover | Back = Ch 01 text */}
                <div id="bookLeaf0" className="book-sheet book-front-cover" style={{ zIndex: 25, transform: 'translateZ(12px) rotateY(0deg)' }}>
                  <div className="sheet-face sheet-face-front book-cover-outer">
                    <div className="book-cover-spine-rib" aria-hidden="true" />
                    <div className="book-cover-border-frame" aria-hidden="true" />
                    <div className="book-cover-crest-wrap">
                      <VictoryCrest className="w-full h-full" />
                    </div>
                    <div className="book-cover-school-name">VICTORY</div>
                    <div className="book-cover-divider" aria-hidden="true" />
                    <div className="book-cover-title">Our School<br />Journey</div>
                    <div className="book-cover-subtitle">LKG to Class XII</div>
                    <div className="sheet-turn-overlay" aria-hidden="true" />
                  </div>
                  <div className="sheet-face sheet-face-back book-cover-inner-rim">
                    <div className="book-paper-page book-page-left" style={{ width: '100%', height: '100%', position: 'relative' }}>
                      <div className="page-inner-frame" aria-hidden="true" />
                      <div className="page-crest-watermark" aria-hidden="true">
                        <VictoryCrest className="w-full h-full" alt="" />
                      </div>
                      <div className="page-chapter-meta">{BOOK_CHAPTERS[0].chapterLabel}</div>
                      <div className="page-left-body">
                        <h3 className="page-stage-title">{BOOK_CHAPTERS[0].title}</h3>
                        <span className="page-class-range">{BOOK_CHAPTERS[0].classes}</span>
                        <div className="page-ornament-rule" aria-hidden="true">◆</div>
                        <p className="page-stage-quote">{BOOK_CHAPTERS[0].quote}</p>
                      </div>
                      <div className="page-folio-footer">
                        <span>{BOOK_CHAPTERS[0].num}</span>
                      </div>
                      <div className="sheet-turn-overlay" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            id="journeyScrollPrompt"
            className={`journey-scroll-prompt${activeChapter === 5 ? ' is-final-chapter' : ''}`}
            aria-live="polite"
          >
            <span className="journey-prompt-arrow" aria-hidden="true">
              <ChevronDown size={13} strokeWidth={2.6} />
            </span>
            <span className="journey-prompt-desktop">SCROLL TO TURN THE PAGE</span>
            <span className="journey-prompt-mobile">SCROLL OR SWIPE TO TURN THE PAGE</span>
            <span className="journey-prompt-final">YOU HAVE REACHED THE FINAL CHAPTER</span>
          </div>

          <div
            id="journeyBookControls"
            className="journey-book-controls"
            role="group"
            aria-label="Jump to school journey chapter"
            data-focused={focusedBtn ? 'true' : undefined}
          >
            <button
              type="button"
              className="book-nav-btn"
              onClick={() => handleStep(-1)}
              aria-label="Previous chapter"
              disabled={activeChapter === 0}
              style={{ opacity: activeChapter === 0 ? 0.45 : 1 }}
            >
              <ChevronLeft size={14} strokeWidth={2.5} />
            </button>
            {CHAPTER_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`book-chapter-pill${activeChapter === idx ? ' is-active' : ''}`}
                aria-current={activeChapter === idx ? 'step' : undefined}
                onClick={() => onSelectChapter(idx)}
              >
                {lbl}
              </button>
            ))}
            <button
              type="button"
              className="book-nav-btn"
              onClick={() => handleStep(1)}
              aria-label="Next chapter"
              disabled={activeChapter === 5}
              style={{ opacity: activeChapter === 5 ? 0.45 : 1 }}
            >
              <ChevronRight size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
