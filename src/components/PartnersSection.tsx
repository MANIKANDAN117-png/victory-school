import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PARTNERS_DATA } from '../data/schoolData';
import { EdwthAcademyLogo, SixthCiviliansLogo, TeamGambitLogo, VictoryCrest } from './BrandAssets';

const CYCLE_DURATION = 10.6;
const RING_CIRC = 930;

const PARTNER_LOGOS = [SixthCiviliansLogo, EdwthAcademyLogo, TeamGambitLogo];

const STEP_TIMES: Record<string, number> = {
  intro: 0.9,
  '0': 2.35,
  '1': 4.35,
  '2': 6.4,
  orbit: 9.2,
};

const ENTRY = { x: 82, y: 24, s: 0.44 };
const SPOT = { x: 50, y: 48, s: 1.02 };
const SLOTS = [
  { x: 50, y: 14, s: 0.58 }, // Top orbital slot: 6th Civilians
  { x: 18, y: 70, s: 0.58 }, // Lower-left orbital slot: EdWth Academy
  { x: 82, y: 70, s: 0.58 }, // Lower-right orbital slot: Team Gambit
];
const FINAL_SCALE = 0.74;

const NODE_WINDOWS = [
  { enter: 1.5, settle: 2.3, exit: 3.2, park: 3.9 },
  { enter: 3.2, settle: 4.0, exit: 5.2, park: 5.9 },
  { enter: 5.2, settle: 6.0, exit: 7.4, park: 8.2 },
];

const PARTICLES = [
  [200, 44, 1.8], [257, 55, 1.4],
  [305, 87, 2.0], [337, 135, 1.3],
  [348, 192, 1.8], [337, 249, 1.4],
  [305, 297, 1.9], [257, 329, 1.3],
  [200, 340, 1.7], [143, 329, 1.4],
  [95, 297, 2.0], [63, 249, 1.3],
  [52, 192, 1.8], [63, 135, 1.5],
  [95, 87, 1.7], [143, 55, 1.3],
] as const;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function computeNodePose(idx: number, t: number) {
  const wins = NODE_WINDOWS[idx];
  const slot = SLOTS[idx];

  if (t < wins.enter) {
    return { x: ENTRY.x, y: ENTRY.y, s: ENTRY.s, o: 0, spot: false };
  }
  if (t < wins.settle) {
    const u = smooth((t - wins.enter) / (wins.settle - wins.enter));
    const arcLift = Math.sin(u * Math.PI) * -7;
    return {
      x: lerp(ENTRY.x, SPOT.x, u),
      y: lerp(ENTRY.y, SPOT.y, u) + arcLift,
      s: lerp(ENTRY.s, SPOT.s, u),
      o: clamp01(u * 1.6),
      spot: true,
    };
  }
  if (t < wins.exit) {
    return { x: SPOT.x, y: SPOT.y, s: SPOT.s, o: 1, spot: true };
  }
  if (t < wins.park) {
    const u = smooth((t - wins.exit) / (wins.park - wins.exit));
    const targetScale = idx === 2 ? FINAL_SCALE : slot.s;
    return {
      x: lerp(SPOT.x, slot.x, u),
      y: lerp(SPOT.y, slot.y, u),
      s: lerp(SPOT.s, targetScale, u),
      o: lerp(1, idx === 2 ? 1 : 0.92, u),
      spot: false,
    };
  }
  const riseU = smooth((t - 7.4) / 0.8);
  const s = idx === 2 ? FINAL_SCALE : lerp(slot.s, FINAL_SCALE, riseU);
  return { x: slot.x, y: slot.y, s, o: lerp(0.92, 1, riseU), spot: false };
}

export function PartnersSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const victoryStageRef = useRef<HTMLDivElement | null>(null);
  const orbitRingRef = useRef<SVGCircleElement | null>(null);
  const outerTrailRef = useRef<SVGCircleElement | null>(null);
  const innerTrailRef = useRef<SVGCircleElement | null>(null);
  const cometGroupRef = useRef<SVGGElement | null>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const timeRef = useRef(2.35);
  const lastFrameRef = useRef<number | null>(null);
  const visibleRef = useRef(false);
  const playingRef = useRef(true);
  const lastStepKeyRef = useRef<string>('0');
  const lastInfoKeyRef = useRef<string>('partner:0');
  const inspectedFinalIdxRef = useRef<number>(-1);
  const arenaSizeRef = useRef({ w: 306, h: 306 });
  const rafIdRef = useRef<number>(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [activeStep, setActiveStep] = useState<string>('0');
  const [infoState, setInfoState] = useState<{ mode: 'intro' | 'partner' | 'orbit'; idx: number }>({
    mode: 'partner',
    idx: 0,
  });
  const [infoFadeKey, setInfoFadeKey] = useState(0);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  const renderAtTime = useCallback((sec: number) => {
    const t = ((sec % CYCLE_DURATION) + CYCLE_DURATION) % CYCLE_DURATION;
    timeRef.current = t;

    // 1. Left Victory Pedestal & Crest (stationary hero anchor)
    const vStage = victoryStageRef.current;
    if (vStage) {
      const pedU = smooth(t / 0.55);
      const crestU = smooth((t - 0.15) / 0.85);
      vStage.style.setProperty('--v-ped-op', pedU.toFixed(3));
      vStage.style.setProperty('--v-ped-y', `${((1 - pedU) * 14).toFixed(1)}px`);
      vStage.style.setProperty('--v-crest-op', clamp01(0.25 + 0.75 * crestU).toFixed(3));
      vStage.style.setProperty('--v-crest-scale', (0.94 + 0.06 * crestU).toFixed(4));
    }

    // 2. Right Cyan Orbital Ring draw (0.0–1.45s), counter-rotating trails & comet spark
    const ringU = smooth(t / 1.45);
    if (orbitRingRef.current) {
      orbitRingRef.current.style.strokeDashoffset = (RING_CIRC * (1 - ringU)).toFixed(1);
    }
    const rotAngle = (t / CYCLE_DURATION) * 360;
    if (cometGroupRef.current) {
      cometGroupRef.current.setAttribute(
        'transform',
        `translate(200, 192) rotate(${(rotAngle * 1.4).toFixed(1)})`
      );
      cometGroupRef.current.style.opacity = clamp01((t - 0.15) / 0.6).toFixed(2);
    }
    if (outerTrailRef.current) {
      outerTrailRef.current.setAttribute('transform', `rotate(${(rotAngle * 0.45).toFixed(1)} 200 192)`);
    }
    if (innerTrailRef.current) {
      innerTrailRef.current.setAttribute('transform', `rotate(${(-rotAngle * 0.6).toFixed(1)} 200 192)`);
    }

    // 3. Position all 3 single-instance partner nodes along spotlight -> slot trajectories
    const aw = arenaSizeRef.current.w;
    const ah = arenaSizeRef.current.h;
    PARTNERS_DATA.forEach((_, idx) => {
      const node = nodeRefs.current[idx];
      if (!node) return;
      const pose = computeNodePose(idx, t);
      const px = (pose.x / 100) * aw;
      const py = (pose.y / 100) * ah;
      node.style.opacity = pose.o.toFixed(3);
      node.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) scale(${pose.s.toFixed(3)})`;
      node.classList.toggle('is-spotlight', pose.spot);
    });

    // 4. Synchronized step controls & info dock state
    let nextStep = 'orbit';
    let nextMode: 'intro' | 'partner' | 'orbit' = 'orbit';
    let nextIdx = inspectedFinalIdxRef.current;

    if (t < 1.5) {
      nextStep = 'intro';
      nextMode = 'intro';
      nextIdx = -1;
    } else if (t < 3.2) {
      nextStep = '0';
      nextMode = 'partner';
      nextIdx = 0;
    } else if (t < 5.2) {
      nextStep = '1';
      nextMode = 'partner';
      nextIdx = 1;
    } else if (t < 7.4) {
      nextStep = '2';
      nextMode = 'partner';
      nextIdx = 2;
    }

    if (lastStepKeyRef.current !== nextStep) {
      lastStepKeyRef.current = nextStep;
      setActiveStep(nextStep);
    }

    const infoKey = `${nextMode}:${nextIdx}`;
    if (lastInfoKeyRef.current !== infoKey) {
      lastInfoKeyRef.current = infoKey;
      setInfoState({ mode: nextMode, idx: nextIdx });
      setInfoFadeKey((k) => k + 1);
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const measureArena = () => {
      const arena = arenaRef.current;
      if (arena) {
        arenaSizeRef.current.w = arena.clientWidth || 306;
        arenaSizeRef.current.h = arena.clientHeight || 306;
      }
    };
    measureArena();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIsPlaying(false);
      playingRef.current = false;
      renderAtTime(9.2);
      return;
    }

    renderAtTime(2.35);

    const stopLoop = () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      lastFrameRef.current = null;
    };

    const tick = (ts: number) => {
      if (!visibleRef.current || !playingRef.current) {
        rafIdRef.current = 0;
        lastFrameRef.current = null;
        return;
      }
      if (lastFrameRef.current === null) {
        lastFrameRef.current = ts;
      }
      const dt = Math.min(0.05, (ts - lastFrameRef.current) / 1000);
      lastFrameRef.current = ts;
      inspectedFinalIdxRef.current = -1;
      renderAtTime(timeRef.current + dt);
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafIdRef.current && visibleRef.current && playingRef.current) {
        lastFrameRef.current = null;
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting && playingRef.current) {
            measureArena();
            startLoop();
          } else {
            stopLoop();
          }
        });
      },
      { threshold: 0.06 }
    );
    io.observe(section);

    const onResize = () => {
      measureArena();
      renderAtTime(timeRef.current);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('resize', onResize);
      stopLoop();
    };
  }, [renderAtTime]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !isPlaying || !visibleRef.current) return;
    if (!rafIdRef.current) {
      lastFrameRef.current = null;
      const step = (ts: number) => {
        if (!visibleRef.current || !playingRef.current) {
          rafIdRef.current = 0;
          lastFrameRef.current = null;
          return;
        }
        if (lastFrameRef.current === null) lastFrameRef.current = ts;
        const dt = Math.min(0.05, (ts - lastFrameRef.current) / 1000);
        lastFrameRef.current = ts;
        inspectedFinalIdxRef.current = -1;
        renderAtTime(timeRef.current + dt);
        rafIdRef.current = window.requestAnimationFrame(step);
      };
      rafIdRef.current = window.requestAnimationFrame(step);
    }
  }, [isPlaying, renderAtTime]);

  const jumpToStep = (key: string) => {
    setIsPlaying(false);
    playingRef.current = false;
    inspectedFinalIdxRef.current = -1;
    renderAtTime(STEP_TIMES[key] ?? STEP_TIMES.orbit);
  };

  const handleNodeClick = (idx: number) => {
    setIsPlaying(false);
    playingRef.current = false;
    if (timeRef.current >= 7.4) {
      inspectedFinalIdxRef.current = idx;
      renderAtTime(timeRef.current);
    } else {
      inspectedFinalIdxRef.current = -1;
      renderAtTime(STEP_TIMES[String(idx)] ?? STEP_TIMES.orbit);
    }
  };

  const activePartner =
    infoState.idx >= 0 && infoState.idx < PARTNERS_DATA.length ? PARTNERS_DATA[infoState.idx] : null;

  return (
    <section
      id="partners"
      ref={sectionRef}
      className="section-anchor partners-dedicated-section"
      aria-label="Community Collaboration Partners"
    >
      <div className="container">
        <div className="partners-band-header" data-reveal="fade-up">
          <div className="partners-band-eyebrow">Community Partners</div>
          <h2 id="partnersHeading" className="partners-band-heading kinetic-heading" data-kinetic-reveal>
            Organisations Collaborating With Our Community
          </h2>
          <p className="partners-band-lead">
            Collaboration Partners of Victory Matriculation Higher Secondary School.{' '}
            <span style={{ fontSize: '0.78rem', color: 'var(--muted-light)' }}>
              [Partner permission pending — Internal Preview Only]
            </span>
          </p>
        </div>

        <div className="partners-showcase-shell" id="partnersShowcaseShell" data-reveal="fade-up">
          <div
            className="partners-showcase-stage"
            id="partnersBand"
            role="region"
            aria-label="Victory School Collaboration Partners Showcase"
            data-partner-permission="pending"
          >
            {/* Sculpted Ivory Satin Folds & Deep Navy Corner Backdrop */}
            <svg
              className="partners-satin-backdrop"
              viewBox="0 0 1200 675"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="satinBase" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCFBF7" />
                  <stop offset="52%" stopColor="#F1EDE4" />
                  <stop offset="100%" stopColor="#E3DDD0" />
                </linearGradient>
                <linearGradient id="satinRidge" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E8E3D8" />
                  <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#E6E0D3" />
                </linearGradient>
                <linearGradient id="navySweep" x1="15%" y1="0%" x2="95%" y2="100%">
                  <stop offset="0%" stopColor="#173059" />
                  <stop offset="55%" stopColor="#0D1E3D" />
                  <stop offset="100%" stopColor="#071226" />
                </linearGradient>
              </defs>
              <rect width="1200" height="675" fill="url(#satinBase)" />
              <path d="M510 0 C690 70, 860 155, 1200 185 L1200 0 Z" fill="url(#navySweep)" />
              <path
                d="M460 0 C645 95, 895 190, 1200 225 L1200 175 C875 142, 700 60, 520 0 Z"
                fill="rgba(255,255,255,0.22)"
              />
              <path d="M445 675 C690 595, 920 510, 1200 415 L1200 675 Z" fill="url(#navySweep)" />
              <path
                d="M-40 530 C240 430, 510 270, 1240 165 L1240 310 C680 395, 360 560, -40 675 Z"
                fill="url(#satinRidge)"
              />
              <path
                d="M210 675 C490 520, 760 365, 1240 285 L1240 420 C875 510, 620 605, 420 675 Z"
                fill="#F9F7F1"
                opacity="0.86"
              />
              <path
                d="M-40 220 C240 245, 520 140, 810 0 L615 0 C395 110, 185 165, -40 140 Z"
                fill="rgba(255,255,255,0.58)"
              />
            </svg>

            {/* Frosted Crystal Framing Accents (Corners Only) */}
            <div className="partners-glass-corner partners-glass-corner-bl" aria-hidden="true" />
            <div className="partners-glass-corner partners-glass-corner-tr" aria-hidden="true" />

            <div className="partners-stage-inner">
              {/* LEFT: Permanently Fixed Victory School Display & Pedestal */}
              <div className="partners-victory-stage" id="partnersVictoryStage" ref={victoryStageRef}>
                <div className="victory-pedestal-plaque">
                  <div className="victory-crest-halo">
                    <VictoryCrest className="w-full h-full" />
                  </div>
                  <div className="victory-pedestal-kicker">VICTORY</div>
                  <div className="victory-pedestal-sub">OUR SCHOOL</div>
                </div>
                <div className="victory-pedestal-slab" aria-hidden="true" />
              </div>

              {/* RIGHT: Glowing Cyan-Blue Orbital Partner System */}
              <div className="partners-orbital-stage" id="partnersOrbitalStage">
                <div className="partners-orbit-arena" id="partnersOrbitArena" ref={arenaRef}>
                  <svg className="partners-orbit-svg" viewBox="0 0 400 400" aria-hidden="true">
                    <defs>
                      <linearGradient id="orbitCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#A5F3FC" />
                        <stop offset="45%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#0EA5E9" />
                      </linearGradient>
                      <radialGradient id="orbitInnerGlow" cx="50%" cy="48%" r="48%">
                        <stop offset="0%" stopColor="rgba(56, 189, 248, 0.14)" />
                        <stop offset="68%" stopColor="rgba(125, 211, 252, 0.05)" />
                        <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
                      </radialGradient>
                    </defs>

                    <circle cx="200" cy="192" r="148" fill="url(#orbitInnerGlow)" />
                    <circle
                      ref={outerTrailRef}
                      cx="200"
                      cy="192"
                      r="160"
                      fill="none"
                      stroke="rgba(56, 189, 248, 0.24)"
                      strokeWidth="0.9"
                      strokeDasharray="110 74"
                    />
                    <circle
                      ref={innerTrailRef}
                      cx="200"
                      cy="192"
                      r="136"
                      fill="none"
                      stroke="rgba(125, 211, 252, 0.20)"
                      strokeWidth="0.8"
                      strokeDasharray="86 94"
                    />

                    {/* Main Luminous Cyan-Blue Circular Ring (drawn 0.0–1.45s) */}
                    <circle
                      ref={orbitRingRef}
                      cx="200"
                      cy="192"
                      r="148"
                      fill="none"
                      stroke="url(#orbitCyanGrad)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRC}
                      strokeDashoffset={0}
                      transform="rotate(-50 200 192)"
                      className="orbit-ring-glow"
                    />

                    {/* Delicate Circumferential Light Particles (16 subtle pinpoints) */}
                    <g fill="#BAE6FD" opacity="0.72">
                      {PARTICLES.map(([cx, cy, r], i) => (
                        <circle key={i} cx={cx} cy={cy} r={r} />
                      ))}
                    </g>

                    {/* Travelling Light Comet Along the Ring */}
                    <g ref={cometGroupRef} transform="translate(200, 192)">
                      <path
                        d="M -26 -145 A 148 148 0 0 1 0 -148"
                        fill="none"
                        stroke="#7DD3FC"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        opacity="0.75"
                      />
                      <circle cx="0" cy="-148" r="6.5" fill="rgba(103, 232, 249, 0.35)" />
                      <circle cx="0" cy="-148" r="2.8" fill="#FFFFFF" />
                    </g>
                  </svg>

                  {/* Exactly 3 Original Partner Logo Nodes (Zero Duplicates / Ghost Nodes) */}
                  {PARTNERS_DATA.map((partner, idx) => {
                    const LogoComp = PARTNER_LOGOS[idx];
                    return (
                      <button
                        key={partner.name}
                        id={`partnerOrbitNode${idx}`}
                        ref={(el) => {
                          nodeRefs.current[idx] = el;
                        }}
                        type="button"
                        data-partner-idx={idx}
                        aria-label={`Inspect ${partner.name} — ${partner.tagline}`}
                        className={`orbit-partner-node${partner.dark ? ' orbit-partner-dark' : ''}`}
                        onClick={() => handleNodeClick(idx)}
                      >
                        <LogoComp className="orbit-partner-img" />
                      </button>
                    );
                  })}
                </div>

                {/* Integrated Liquid Glass Company Details Card */}
                <div
                  key={infoFadeKey}
                  className="partners-info-dock is-fading"
                  id="partnersInfoDock"
                  aria-live="polite"
                >
                  {activePartner ? (
                    <>
                      <div className="partner-info-cat">{activePartner.category}</div>
                      <h4 className="partner-info-name">{activePartner.name}</h4>
                      <div className="partner-info-tagline">{activePartner.tagline}</div>
                      <p className="partner-info-desc">{activePartner.desc}</p>
                    </>
                  ) : infoState.mode === 'intro' ? (
                    <>
                      <div className="partner-info-cat">PARTNERSHIP SHOWCASE</div>
                      <h4 className="partner-info-name">Victory School &amp; Community Partners</h4>
                      <div className="partner-info-tagline">OUR SCHOOL · SHARED GROWTH</div>
                      <p className="partner-info-desc">
                        Introducing our collaborating partners around Victory Matriculation Higher Secondary School.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="partner-info-cat">COMMUNITY COLLABORATION</div>
                      <h4 className="partner-info-name">3 Partner Organisations</h4>
                      <div className="partner-info-tagline">
                        WITH VICTORY MATRICULATION HIGHER SECONDARY SCHOOL
                      </div>
                      <p className="partner-info-desc">
                        Select any orbiting logo to inspect partner details.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Discreet Sequence & Playback Controls */}
          <div
            className="partners-stage-controls"
            id="partnersStageControls"
            role="navigation"
            aria-label="Collaboration Showcase Controls"
          >
            <button
              type="button"
              id="partnersPlayPauseBtn"
              className="partners-ctrl-btn partners-ctrl-toggle"
              onClick={() => {
                setIsPlaying((p) => {
                  const next = !p;
                  playingRef.current = next;
                  if (next) visibleRef.current = true;
                  return next;
                });
              }}
              aria-label={isPlaying ? 'Pause partner animation' : 'Play partner animation'}
            >
              {isPlaying ? <Pause size={13} strokeWidth={2.5} /> : <Play size={13} strokeWidth={2.5} />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>

            {[
              { key: 'intro', label: 'Intro' },
              { key: '0', label: '01 6th Civilians' },
              { key: '1', label: '02 EdWth Academy' },
              { key: '2', label: '03 Team Gambit' },
              { key: 'orbit', label: 'Final Orbit' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                data-partner-step={item.key}
                className={`partners-ctrl-btn${activeStep === item.key ? ' is-active' : ''}`}
                onClick={() => jumpToStep(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
