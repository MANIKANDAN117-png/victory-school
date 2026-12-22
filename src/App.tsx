import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SECTIONS } from './data/schoolData';
import { Navbar } from './components/Navbar';
import { QuickNavDrawer, SearchModal } from './components/SearchAndDrawer';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { JourneyBookSection } from './components/JourneyBookSection';
import { AcademicsSection } from './components/AcademicsSection';
import { CampusSection } from './components/CampusSection';
import { PhotoLightboxModal, StudentLifeSection } from './components/StudentLifeSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { PartnersSection } from './components/PartnersSection';
import { Footer } from './components/Footer';

const LEAF_WINDOWS: [number, number, number][] = [
  [0.06, 0.20, -179.9],
  [0.28, 0.40, -179.8],
  [0.48, 0.60, -179.7],
  [0.68, 0.80, -179.6],
  [0.85, 0.94, -179.5],
];

const BOOK_LEAF_Z_RIGHT = [12.0, 9.0, 6.0, 3.0, 0.0];
const BOOK_LEAF_Z_LEFT = [-10.0, -5.0, 0.0, 5.0, 10.0];
const CHAPTER_TARGET_PROGRESS = [0.0, 0.24, 0.44, 0.64, 0.83, 0.96];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

export default function App() {
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeBookChapter, setActiveBookChapter] = useState(0);
  const [activeAcademicStage, setActiveAcademicStage] = useState(0);
  const [activeBusStage, setActiveBusStage] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const activeAmbLayerRef = useRef<'A' | 'B'>('A');
  const lastAmbIdxRef = useRef<number>(-1);
  const academicManualLockRef = useRef<number>(0);

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const ambCanvasRef = useRef<HTMLDivElement | null>(null);
  const ambLayerARef = useRef<HTMLDivElement | null>(null);
  const ambLayerBRef = useRef<HTMLDivElement | null>(null);

  const anyModalOpen = searchOpen || drawerOpen || lightboxIdx !== null;

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3400);
  }, []);

  const navigateTo = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (ambCanvasRef.current) {
      ambCanvasRef.current.classList.add('is-instant-jump');
      window.setTimeout(() => ambCanvasRef.current?.classList.remove('is-instant-jump'), 500);
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectBookChapter = useCallback((chapterIdx: number) => {
    const pinWrap = document.getElementById('journeyBookPinWrap');
    if (!pinWrap) return;
    const rect = pinWrap.getBoundingClientRect();
    const wrapTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, pinWrap.offsetHeight - window.innerHeight);
    const targetP = CHAPTER_TARGET_PROGRESS[Math.max(0, Math.min(5, chapterIdx))] ?? 0;
    window.scrollTo({
      top: wrapTop + scrollable * targetP,
      behavior: 'smooth',
    });
    setActiveBookChapter(chapterIdx);
  }, []);

  const handleSelectAcademicStage = useCallback((idx: number, scrollIntoView = false) => {
    setActiveAcademicStage(idx);
    academicManualLockRef.current = Date.now() + 900;
    if (scrollIntoView) {
      const card = document.getElementById(`academic-story-${idx}`);
      if (card) {
        const y = card.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  }, []);

  // Body scroll lock & inert background toggling when overlays are open
  useEffect(() => {
    const body = document.body;
    const shellSelectors = ['header.nav-header', '#mobileBottomDock', 'main.site-wrapper', '#siteFooter'];
    if (anyModalOpen) {
      body.style.overflow = 'hidden';
      shellSelectors.forEach((sel) => {
        document.querySelector(sel)?.setAttribute('inert', '');
      });
    } else {
      body.style.overflow = '';
      shellSelectors.forEach((sel) => {
        document.querySelector(sel)?.removeAttribute('inert');
      });
    }
    return () => {
      body.style.overflow = '';
      shellSelectors.forEach((sel) => {
        document.querySelector(sel)?.removeAttribute('inert');
      });
    };
  }, [anyModalOpen]);

  // Global keyboard shortcuts (Cmd/Ctrl+K search, Escape close)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDrawerOpen(false);
        setLightboxIdx(null);
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        else if (drawerOpen) setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, drawerOpen]);

  // Kinetic Typography, Content Reveal & Footer Reveal Engines
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      root.classList.add('has-kinetic-typography', 'has-content-reveal', 'has-footer-motion');
    }

    // Tokenize kinetic headings while keeping <br> elements intact
    const kineticHeadings = Array.from(document.querySelectorAll<HTMLElement>('[data-kinetic-reveal]'));
    kineticHeadings.forEach((heading) => {
      if (heading.dataset.kineticInit === '1') return;
      heading.dataset.kineticInit = '1';
      heading.classList.add('kinetic-heading');

      if (reduced) {
        heading.classList.add('is-revealed');
        return;
      }

      let wordIdx = 0;
      const walk = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent ?? '';
          if (!text.trim()) return;
          const frag = document.createDocumentFragment();
          const parts = text.split(/(\s+)/);
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement('span');
              span.className = 'kinetic-word';
              span.style.setProperty('--word-index', String(wordIdx++));
              span.textContent = part;
              frag.appendChild(span);
            }
          });
          node.parentNode?.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          if (el.tagName === 'BR') return;
          Array.from(el.childNodes).forEach(walk);
        }
      };
      Array.from(heading.childNodes).forEach(walk);
    });

    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '[data-kinetic-reveal], [data-reveal], [data-reveal-img], [data-reveal-group], .footer-col, #footerHorizonLine'
      )
    );

    if (reduced) {
      revealTargets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    // Reveal hero elements immediately so above-the-fold never flashes blank
    const heroEl = document.getElementById('home');
    if (heroEl) {
      heroEl
        .querySelectorAll<HTMLElement>('[data-kinetic-reveal], [data-reveal], [data-reveal-img]')
        .forEach((el) => el.classList.add('is-revealed'));
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        io.observe(el);
      }
    });

    // Safety fallback timeout so no content ever remains hidden
    const fallbackTimer = window.setTimeout(() => {
      revealTargets.forEach((el) => el.classList.add('is-revealed'));
    }, 3500);

    return () => {
      io.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  // Specular Reflection Pointermove Engine (.glass-specular)
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.glass-specular'));
    const cleanups: (() => void)[] = [];

    elements.forEach((el) => {
      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--glare-x', `${(e.clientX - rect.left).toFixed(1)}px`);
        el.style.setProperty('--glare-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      };
      const onEnter = () => el.classList.add('is-hovered');
      const onLeave = () => el.classList.remove('is-hovered');

      el.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerenter', onEnter, { passive: true });
      el.addEventListener('pointerleave', onLeave, { passive: true });

      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointerleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  // Central Zero-Thrash RAF Scroll Engine (Cached Refs + Pre-Measured Layout + GPU-only Writes)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Cache all DOM elements once (zero querySelector/getElementById inside scroll handler)
    const sectionEls = SECTIONS.map((sec) => document.getElementById(sec.id));
    const heroImg = document.querySelector<HTMLElement>('.hero-fullbleed-img');
    const skyBlock = document.querySelector<HTMLElement>('.hero-sky-block');
    const bookStage = document.getElementById('journeyBookStage');
    const bookSticky = document.querySelector<HTMLElement>('#journey .journey-book-sticky');
    const bookHeader = document.querySelector<HTMLElement>('#journey .journey-book-header');
    const bookPrompt = document.getElementById('journeyScrollPrompt');
    const bookControls = document.getElementById('journeyBookControls');
    const topNav = document.querySelector<HTMLElement>('.nav-capsule');
    const mobDock = document.getElementById('mobileBottomDock');
    const pinWrap = document.getElementById('journeyBookPinWrap');
    const bookRig = document.getElementById('bookRig');
    const bookCarrier = document.getElementById('bookFloatCarrier');
    const bookShadow = document.getElementById('bookFloorShadow');
    const bookLeaves = [0, 1, 2, 3, 4].map((i) => document.getElementById(`bookLeaf${i}`));
    const storyBlocks = Array.from(document.querySelectorAll<HTMLElement>('.academic-story-block'));
    const busPin = document.getElementById('campusBusPinWrap');
    const busScene = document.getElementById('campusBusScene');
    const busVehicle = document.getElementById('campusBusVehicle');
    const rearW = document.getElementById('busWheelRear');
    const frontW = document.getElementById('busWheelFront');
    const road = document.getElementById('busRoadMarkings');
    const scenery = document.getElementById('busSceneryLayer');
    const meter = document.getElementById('busRouteMeterFill');
    const fleetLayer = document.getElementById('busPhotoLayerFleet');
    const yardLayer = document.getElementById('busPhotoLayerYard');
    const conn = document.getElementById('admissionsConnectorPath');
    const admEl = document.getElementById('admissions');
    const footerEl = document.getElementById('siteFooter');
    const footerBgEl = document.getElementById('footerBgParallax');
    const footerRibEl = document.getElementById('footerRibbonShift');

    // Pre-measured layout metrics (updated only on mount/resize/content change)
    const layout = {
      vw: window.innerWidth || 1440,
      vh: window.innerHeight || 900,
      docHeight: 1,
      sectionTops: new Array<number>(SECTIONS.length).fill(0),
      bookTop: 0,
      bookHeight: 0,
      bookScrollable: 1,
      storyCenters: [] as number[],
      busTop: 0,
      busHeight: 0,
      busScrollable: 1,
      busSceneW: 640,
      busW: 200,
      admTop: 0,
      footerTop: 0,
      footerH: 0,
    };

    // State caches to eliminate redundant DOM writes and React re-renders
    const cache = {
      sectionIdx: -1,
      bookChapter: -1,
      academicStage: -1,
      busStage: -1,
      progress: '',
      heroTf: '',
      heroLift: '',
      rigTf: '',
      shadowTf: '',
      shadowOp: '',
      openSettled: null as boolean | null,
      leafTf: ['', '', '', '', ''],
      leafFold: ['', '', '', '', ''],
      leafZ: ['', '', '', '', ''],
      busX: '',
      busBob: '',
      busOp: '',
      wheelDeg: '',
      roadX: '',
      sceneryX: '',
      busProg: '',
      admOffset: '',
      footerBgY: '',
      footerRibX: '',
      bookLastP: -1,
      busLastP: -1,
    };

    const applyAmbientTheme = (idx: number) => {
      if (idx === lastAmbIdxRef.current) return;
      const meta = SECTIONS[idx];
      if (!meta) return;
      lastAmbIdxRef.current = idx;

      document.documentElement.style.setProperty('--section-tint-rim', meta.rim);

      const nextLayer = activeAmbLayerRef.current === 'A' ? ambLayerBRef.current : ambLayerARef.current;
      const prevLayer = activeAmbLayerRef.current === 'A' ? ambLayerARef.current : ambLayerBRef.current;
      if (!nextLayer || !prevLayer) return;

      nextLayer.style.setProperty('--amb-base', meta.base);
      nextLayer.style.setProperty('--amb-g1', meta.g1);
      nextLayer.style.setProperty('--amb-pos1', meta.p1);
      nextLayer.style.setProperty('--amb-g2', meta.g2);
      nextLayer.style.setProperty('--amb-pos2', meta.p2);
      nextLayer.style.opacity = '1';
      prevLayer.style.opacity = '0';
      activeAmbLayerRef.current = activeAmbLayerRef.current === 'A' ? 'B' : 'A';
    };

    const sizeJourneyBookStage = () => {
      if (!bookStage || !bookSticky) return;
      const vw = document.documentElement.clientWidth || window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const isNarrow = vw <= 720;

      let topSafe = isNarrow ? 70 : 82;
      if (topNav) {
        const r = topNav.getBoundingClientRect();
        if (r.height > 0 && r.bottom > 0 && r.bottom < 140) {
          topSafe = Math.round(r.bottom + 10);
        }
      }

      let botSafe = 12;
      if (vw <= 900 && mobDock) {
        const dr = mobDock.getBoundingClientRect();
        if (dr.height > 0 && dr.top < vh) {
          botSafe = Math.max(76, Math.round(vh - dr.top + 8));
        }
      }

      bookSticky.style.paddingTop = `${topSafe}px`;
      bookSticky.style.paddingBottom = `${botSafe}px`;

      const headerH = bookHeader ? bookHeader.offsetHeight : 64;
      const promptH = bookPrompt ? bookPrompt.offsetHeight : 20;
      const controlsH = bookControls ? bookControls.offsetHeight : 36;
      const safetyMargin = isNarrow ? 34 : 40;

      const availH = Math.max(170, vh - topSafe - botSafe - headerH - promptH - controlsH - safetyMargin);
      const aspect = isNarrow ? 1.14 : 1.54;
      const maxW = isNarrow ? Math.min(vw - 16, 500) : Math.min(vw * 0.92, 900);
      const fitW = Math.floor(Math.min(maxW, availH * aspect));

      bookStage.style.width = `${fitW}px`;
      bookStage.style.aspectRatio = isNarrow ? '1.14 / 1' : '1.54 / 1';
    };

    const measureLayout = () => {
      const sy = window.scrollY;
      layout.vw = document.documentElement.clientWidth || window.innerWidth || 1440;
      layout.vh = window.innerHeight || 900;
      layout.docHeight = Math.max(1, document.documentElement.scrollHeight - layout.vh);

      for (let i = 0; i < sectionEls.length; i++) {
        const el = sectionEls[i];
        layout.sectionTops[i] = el ? el.getBoundingClientRect().top + sy : 0;
      }

      if (pinWrap) {
        const r = pinWrap.getBoundingClientRect();
        layout.bookTop = r.top + sy;
        layout.bookHeight = r.height;
        layout.bookScrollable = Math.max(1, r.height - layout.vh);
      }

      layout.storyCenters = storyBlocks.map((blk) => {
        const r = blk.getBoundingClientRect();
        return r.top + sy + r.height * 0.45;
      });

      if (busPin) {
        const r = busPin.getBoundingClientRect();
        layout.busTop = r.top + sy;
        layout.busHeight = r.height;
        layout.busScrollable = Math.max(1, r.height - layout.vh);
      }
      if (busScene) layout.busSceneW = busScene.clientWidth || 640;
      if (busVehicle) layout.busW = busVehicle.clientWidth || 200;

      if (admEl) layout.admTop = admEl.getBoundingClientRect().top + sy;
      if (footerEl) {
        const r = footerEl.getBoundingClientRect();
        layout.footerTop = r.top + sy;
        layout.footerH = r.height;
      }
    };

    const applyJourneyBookPose = (rawProgress: number) => {
      if (!bookRig) return;
      const p = clamp01(rawProgress);
      if (Math.abs(p - cache.bookLastP) < 0.0004) return;
      cache.bookLastP = p;

      const leafTs = LEAF_WINDOWS.map(([s, e]) => smoothstep((p - s) / Math.max(0.001, e - s)));
      const coverOpenT = leafTs[0];

      const isNarrowMob = layout.vw <= 720;
      const rigX = -25 * (1 - coverOpenT);
      const rigYaw = (isNarrowMob ? -14 : -18) * (1 - coverOpenT);
      const rigPitch =
        (isNarrowMob ? 6.5 : 8.5) * (1 - coverOpenT) +
        (isNarrowMob ? 3.2 : 4.5) * coverOpenT -
        (p > 0.94 ? ((p - 0.94) / 0.06) * 1.5 : 0);

      let turnDip = 0;
      for (let i = 1; i < 5; i++) {
        turnDip += Math.sin(Math.PI * leafTs[i]);
      }
      const openScaleMax = isNarrowMob ? 0.985 : 1.005;
      const openScaleBase = isNarrowMob ? 0.90 : 0.92;
      let camScale =
        openScaleBase + (openScaleMax - openScaleBase) * coverOpenT - 0.025 * Math.min(1, turnDip);
      if (p < 0.06) {
        camScale = (openScaleBase - 0.025) + 0.025 * smoothstep(p / 0.06);
      } else if (p > 0.94) {
        camScale = openScaleMax - 0.045 * smoothstep((p - 0.94) / 0.06);
      }

      const rigTf = `translate3d(${rigX.toFixed(2)}%, 0, 0) rotateY(${rigYaw.toFixed(2)}deg) rotateX(${rigPitch.toFixed(2)}deg) scale(${camScale.toFixed(4)})`;
      if (cache.rigTf !== rigTf) {
        cache.rigTf = rigTf;
        bookRig.style.transform = rigTf;
      }

      const settled = p > 0.03;
      if (bookCarrier && cache.openSettled !== settled) {
        cache.openSettled = settled;
        bookCarrier.classList.toggle('is-open-settled', settled);
      }

      if (bookShadow) {
        const sScale = (0.58 + 0.42 * coverOpenT).toFixed(3);
        const sTf = `translateX(-50%) scaleX(${sScale})`;
        if (cache.shadowTf !== sTf) {
          cache.shadowTf = sTf;
          bookShadow.style.transform = sTf;
        }
        const sOp = (0.55 + 0.4 * coverOpenT).toFixed(2);
        if (cache.shadowOp !== sOp) {
          cache.shadowOp = sOp;
          bookShadow.style.opacity = sOp;
        }
      }

      for (let idx = 0; idx < LEAF_WINDOWS.length; idx++) {
        const leaf = bookLeaves[idx];
        if (!leaf) continue;
        const maxAng = LEAF_WINDOWS[idx][2];
        const t = leafTs[idx];
        const rotDeg = maxAng * t;
        const foldFactor = Math.sin(Math.PI * t);
        const archSkew = idx > 0 ? -1.4 * foldFactor : 0;
        const zDepth =
          BOOK_LEAF_Z_RIGHT[idx] * (1 - t) + BOOK_LEAF_Z_LEFT[idx] * t + foldFactor * 16.0;
        const tf = `translateZ(${zDepth.toFixed(2)}px) rotateY(${rotDeg.toFixed(2)}deg)${
          archSkew ? ` skewY(${archSkew.toFixed(2)}deg)` : ''
        }`;
        if (cache.leafTf[idx] !== tf) {
          cache.leafTf[idx] = tf;
          leaf.style.transform = tf;
        }
        const foldStr = foldFactor.toFixed(2);
        if (cache.leafFold[idx] !== foldStr) {
          cache.leafFold[idx] = foldStr;
          leaf.style.setProperty('--turn-fold', foldStr);
        }
        const zStr = rotDeg <= -90 ? String(11 + idx) : String(25 - idx);
        if (cache.leafZ[idx] !== zStr) {
          cache.leafZ[idx] = zStr;
          leaf.style.zIndex = zStr;
        }
      }

      const activeIdx =
        p >= 0.895 ? 5 : p >= 0.74 ? 4 : p >= 0.54 ? 3 : p >= 0.34 ? 2 : p >= 0.13 ? 1 : 0;
      if (cache.bookChapter !== activeIdx) {
        cache.bookChapter = activeIdx;
        setActiveBookChapter(activeIdx);
      }
    };

    const updateFrame = () => {
      const scrollY = window.scrollY;
      const vh = layout.vh;

      // 1. Reading progress bar (GPU scaleX only — zero layout/paint)
      if (progressBarRef.current) {
        const progStr = clamp01(scrollY / layout.docHeight).toFixed(4);
        if (cache.progress !== progStr) {
          cache.progress = progStr;
          progressBarRef.current.style.transform = `scaleX(${progStr})`;
        }
      }

      // 2. Active section detection using pre-measured tops (zero offsetTop reads!)
      const probeY = scrollY + vh * 0.4;
      let currentIdx = 0;
      for (let i = 0; i < layout.sectionTops.length; i++) {
        if (layout.sectionTops[i] <= probeY) {
          currentIdx = i;
        }
      }
      if (cache.sectionIdx !== currentIdx) {
        cache.sectionIdx = currentIdx;
        setActiveSectionIdx(currentIdx);
        applyAmbientTheme(currentIdx);
      }

      // 3. Hero parallax (gated to hero visibility)
      if (!reduced && scrollY <= vh * 1.35) {
        const heroProgress = clamp01(scrollY / Math.max(1, vh));
        if (heroImg) {
          const tf = `translate3d(0, ${(-heroProgress * 22).toFixed(1)}px, 0)`;
          if (cache.heroTf !== tf) {
            cache.heroTf = tf;
            heroImg.style.transform = tf;
          }
        }
        if (skyBlock) {
          const lift = `${(-heroProgress * 40).toFixed(1)}px`;
          if (cache.heroLift !== lift) {
            cache.heroLift = lift;
            skyBlock.style.setProperty('--hero-text-lift', lift);
          }
        }
      }

      // 4. Interactive 3D Hardcover Journey Book (clamped & skipped when unchanged)
      if (pinWrap) {
        if (reduced) {
          applyJourneyBookPose(0.24);
        } else {
          const p = clamp01((scrollY - layout.bookTop) / layout.bookScrollable);
          applyJourneyBookPose(p);
        }
      }

      // 5. Academics sticky storytelling sync (pre-measured centers)
      if (layout.storyCenters.length > 0 && Date.now() > academicManualLockRef.current) {
        const targetAbsY = scrollY + vh * 0.44;
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let i = 0; i < layout.storyCenters.length; i++) {
          const d = Math.abs(layout.storyCenters[i] - targetAbsY);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
        if (cache.academicStage !== bestIdx) {
          cache.academicStage = bestIdx;
          setActiveAcademicStage(bestIdx);
        }
      }

      // 6. Pinned School Bus Journey animation (exact 4-stage stop & gate exit choreography)
      if (busPin && busScene && busVehicle) {
        const bp = clamp01((scrollY - layout.busTop) / layout.busScrollable);
        if (Math.abs(bp - cache.busLastP) >= 0.0008) {
          cache.busLastP = bp;
          const sceneW = Math.max(280, layout.busSceneW);
          const busW = Math.max(120, layout.busW);
          const marginPx = Math.max(12, Math.round(sceneW * 0.024));
          const isNarrow = layout.vw <= 980;
          const shelterCenterRatio = isNarrow ? 0.72 : 0.60;
          const shelterHalfW = isNarrow ? 33 : Math.max(42, Math.round(sceneW * 0.048));
          const shelterLeftPx = sceneW * shelterCenterRatio - shelterHalfW;

          const startLeftPx = marginPx;
          const stopLeftPx = Math.max(startLeftPx + 24, Math.round(shelterLeftPx - busW - Math.max(8, sceneW * 0.012)));
          const exitRightPx = sceneW + 18;

          let busXNum: number;
          let busOpNum = 1;
          if (bp < 0.14) {
            const k = bp / 0.14;
            busXNum = startLeftPx + k * k * ((stopLeftPx - startLeftPx) * 0.14);
          } else if (bp < 0.45) {
            const k = (bp - 0.14) / 0.31;
            const ease = k * k * (3 - 2 * k);
            busXNum = startLeftPx + (stopLeftPx - startLeftPx) * (0.14 + ease * 0.74);
          } else if (bp < 0.78) {
            const k = (bp - 0.45) / 0.33;
            const easeOut = 1 - (1 - k) * (1 - k);
            busXNum = startLeftPx + (stopLeftPx - startLeftPx) * (0.88 + easeOut * 0.12);
          } else {
            const k = (bp - 0.78) / 0.22;
            const easeIn = k * k * (3 - 2 * k);
            busXNum = stopLeftPx + easeIn * (exitRightPx - stopLeftPx);
            busOpNum = bp > 0.94 ? Math.max(0.25, 1 - ((bp - 0.94) / 0.06) * 0.75) : 1;
          }

          const totalTravelSpan = Math.max(1, exitRightPx - startLeftPx);
          const travelNorm = (busXNum - startLeftPx) / totalTravelSpan;
          const wheelRadiusPx = Math.max(12, busW * 0.068);
          const wheelDegNum = ((busXNum - startLeftPx) / wheelRadiusPx) * (180 / Math.PI);
          const subtleBob = !reduced && bp > 0.01 && bp < 0.98 ? Math.sin(wheelDegNum * 0.08) * 1.1 : 0;

          const busX = `${busXNum.toFixed(1)}px`;
          const bob = `${subtleBob.toFixed(2)}px`;
          const busOp = busOpNum.toFixed(3);
          const wheelDeg = `${wheelDegNum.toFixed(1)}deg`;

          if (cache.busX !== busX) {
            cache.busX = busX;
            busVehicle.style.setProperty('--bus-x', busX);
          }
          if (cache.busBob !== bob) {
            cache.busBob = bob;
            busVehicle.style.setProperty('--bus-bob', bob);
          }
          if (cache.busOp !== busOp) {
            cache.busOp = busOp;
            busVehicle.style.setProperty('--bus-op', busOp);
          }
          if (cache.wheelDeg !== wheelDeg) {
            cache.wheelDeg = wheelDeg;
            if (rearW) rearW.style.setProperty('--wheel-deg', wheelDeg);
            if (frontW) frontW.style.setProperty('--wheel-deg', wheelDeg);
          }

          const normX = travelNorm * 240;
          const roadX = `${(-normX * 1.25).toFixed(1)}px`;
          if (road && cache.roadX !== roadX) {
            cache.roadX = roadX;
            road.style.setProperty('--road-x', roadX);
          }
          const sceneryX = `${(-normX * 0.36).toFixed(1)}px`;
          if (scenery && cache.sceneryX !== sceneryX) {
            cache.sceneryX = sceneryX;
            scenery.style.setProperty('--scenery-x', sceneryX);
          }
          const busProg = Math.max(0.03, bp).toFixed(3);
          if (meter && cache.busProg !== busProg) {
            cache.busProg = busProg;
            meter.style.setProperty('--bus-prog', busProg);
          }

          const fleetBlend = clamp01((bp - 0.32) / 0.14);
          if (fleetLayer) {
            fleetLayer.style.setProperty('--slide-op', (1 - fleetBlend).toFixed(3));
            fleetLayer.style.setProperty('--slide-x', `${(-bp * 18).toFixed(1)}px`);
            fleetLayer.style.setProperty('--slide-y', '0px');
            fleetLayer.style.setProperty('--slide-scale', (1.03 + Math.min(1, bp / 0.46) * 0.08).toFixed(3));
          }
          if (yardLayer) {
            yardLayer.style.setProperty('--slide-op', fleetBlend.toFixed(3));
            yardLayer.style.setProperty('--slide-x', `${((1 - bp) * 16 - 4).toFixed(1)}px`);
            yardLayer.style.setProperty('--slide-y', `${((1 - fleetBlend) * 10).toFixed(1)}px`);
            yardLayer.style.setProperty('--slide-scale', (1.10 - Math.max(0, bp - 0.32) * 0.09).toFixed(3));
            yardLayer.style.opacity = fleetBlend.toFixed(3);
          }

          const bStage = bp >= 0.78 ? 3 : bp >= 0.45 ? 2 : bp >= 0.14 ? 1 : 0;
          if (cache.busStage !== bStage) {
            cache.busStage = bStage;
            setActiveBusStage(bStage);
          }
        }
      }

      // 7. Admissions Connector SVG draw (gated to near-viewport)
      if (conn && admEl && !reduced) {
        const relTop = layout.admTop - scrollY;
        if (relTop < vh + 120 && relTop > -vh) {
          const drawP = clamp01((vh - relTop) / (vh * 0.9));
          const dashOff = String(Math.round(260 * (1 - drawP)));
          if (cache.admOffset !== dashOff) {
            cache.admOffset = dashOff;
            conn.style.strokeDashoffset = dashOff;
          }
        }
      }

      // 8. Footer parallax & filmstrip drift (gated to near-viewport)
      if (footerEl && !reduced) {
        const fTop = layout.footerTop - scrollY;
        if (fTop < vh + 80 && fTop + layout.footerH > -80) {
          const fp = clamp01((vh - fTop) / (vh + layout.footerH));
          const bgY = `${((fp - 0.5) * 34).toFixed(1)}px`;
          const ribX = `${((0.5 - fp) * 20).toFixed(1)}px`;
          if (footerBgEl && cache.footerBgY !== bgY) {
            cache.footerBgY = bgY;
            footerBgEl.style.setProperty('--footer-bg-y', bgY);
          }
          if (footerRibEl && cache.footerRibX !== ribX) {
            cache.footerRibX = ribX;
            footerRibEl.style.setProperty('--footer-ribbon-x', ribX);
          }
        }
      }
    };

    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateFrame();
        });
      }
    };

    let resizeRafId = 0;
    const onResize = () => {
      if (!resizeRafId) {
        resizeRafId = window.requestAnimationFrame(() => {
          resizeRafId = 0;
          sizeJourneyBookStage();
          measureLayout();
          cache.bookLastP = -1;
          cache.busLastP = -1;
          updateFrame();
        });
      }
    };

    sizeJourneyBookStage();
    measureLayout();
    applyAmbientTheme(0);
    updateFrame();

    // Re-measure once images/fonts settle so section tops stay exact
    let lastBodyH = document.body.scrollHeight;
    let lastBodyW = document.body.clientWidth;
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            const nextH = document.body.scrollHeight;
            const nextW = document.body.clientWidth;
            if (Math.abs(nextH - lastBodyH) > 2 || Math.abs(nextW - lastBodyW) > 2) {
              lastBodyH = nextH;
              lastBodyW = nextW;
              onResize();
            }
          })
        : null;
    ro?.observe(document.body);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('load', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
      ro?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
    };
  }, []);

  return (
    <>
      {/* Reading-Progress Bar */}
      <div id="progressBar" ref={progressBarRef} className="progress-bar-top" aria-hidden="true" />

      {/* Two-Layer Stationary Ambient Section Glow Crossfade Canvas */}
      <div id="ambientCanvas" ref={ambCanvasRef} className="ambient-canvas" aria-hidden="true">
        <div
          id="ambientLayerA"
          ref={ambLayerARef}
          className="ambient-layer"
          style={{ opacity: 1 }}
        />
        <div
          id="ambientLayerB"
          ref={ambLayerBRef}
          className="ambient-layer"
          style={{ opacity: 0 }}
        />
      </div>

      {/* Floating Liquid Glass Navbar & Mobile Dock */}
      <Navbar
        activeIndex={activeSectionIdx}
        onNavigate={navigateTo}
        onOpenSearch={() => {
          setDrawerOpen(false);
          setSearchOpen(true);
        }}
        onOpenDrawer={() => {
          setSearchOpen(false);
          setDrawerOpen(true);
        }}
      />

      {/* Primary Content Wrapper */}
      <main className="site-wrapper">
        <HeroSection onNavigate={navigateTo} />
        <AboutSection />
        <JourneyBookSection
          activeChapter={activeBookChapter}
          onSelectChapter={handleSelectBookChapter}
        />
        <AcademicsSection
          activeStage={activeAcademicStage}
          onSelectStage={handleSelectAcademicStage}
        />
        <CampusSection busStage={activeBusStage} />
        <StudentLifeSection
          onOpenLightbox={(idx) => setLightboxIdx(idx)}
          isModalOpen={anyModalOpen}
        />
        <AdmissionsSection onToast={showToast} />
        <ContactSection />
        <PartnersSection />
      </main>

      {/* Deep Forest Institutional Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Accessible Overlays rendered outside <main> so inert never blocks them */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={navigateTo}
      />

      <QuickNavDrawer
        isOpen={drawerOpen}
        activeIndex={activeSectionIdx}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigateTo}
      />

      <PhotoLightboxModal
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(idx) => setLightboxIdx(idx)}
      />

      {/* Floating Admissions Preview Toast */}
      <div
        id="admissions-toast"
        className={`surface-crisp${toastMsg ? ' active' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg && (
          <>
            <CheckCircle2 size={18} color="#16A34A" strokeWidth={2.5} aria-hidden="true" />
            <span>{toastMsg}</span>
          </>
        )}
      </div>
    </>
  );
}
