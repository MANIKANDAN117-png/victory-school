import React from 'react';
import { BUS_STAGES, IMAGES } from '../data/schoolData';
import { SafeImage } from './BrandAssets';

interface CampusSectionProps {
  busStage: number;
}

export function CampusSection({ busStage }: CampusSectionProps) {
  const activeStage = BUS_STAGES[busStage] ?? BUS_STAGES[0];

  return (
    <section id="campus" className="section-anchor">
      <div className="container">
        <div className="section-eyebrow glass-clear" style={{ color: '#059669' }} data-reveal="fade-in">
          <span>05 · Campus &amp; Facilities</span>
        </div>

        <h2 className="section-heading kinetic-heading" data-kinetic-reveal>
          Safe, Purpose-Built Environment for Every Learner
        </h2>
        <p className="section-lead" data-reveal="fade-up">
          Explore our verified campus buildings and dedicated learning rooms, sports facilities, and scroll-controlled school transportation experience.
        </p>

        {/* A. CAMPUS & INFRASTRUCTURE SHOWCASE */}
        <div className="campus-experience-block" id="campusInfraShowcase">
          <div className="campus-sub-header" data-reveal="fade-up">
            <div>
              <span className="campus-sub-kicker">Part A · Campus &amp; Infrastructure</span>
              <h3 className="campus-sub-title">Main Academic Block, Classrooms &amp; Specialized Rooms</h3>
              <p className="campus-sub-lead">Verified school facilities photographed across our Chinnalapatti campus.</p>
            </div>
          </div>

          <div className="campus-infra-stack" data-reveal-group>
            {/* Facility 01: Wide Panoramic Main School Building & Classrooms */}
            <article className="campus-panorama-card" data-reveal="fade-up">
              <div className="campus-panorama-media">
                <span className="campus-media-chip">01 · Campus Building</span>
                <SafeImage
                  src={IMAGES.campusHero}
                  alt="Victory Matriculation Higher Secondary School main multi-storey academic building and central grounds"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="campus-panorama-body">
                <span className="campus-feature-num">Main Building &amp; Classrooms</span>
                <h4 className="campus-feature-title">Multi-Storey Academic Block &amp; Open Courtyard</h4>
                <p className="campus-feature-desc">
                  Well-ventilated classroom wings across multiple storeys overlook our broad open assembly ground and shaded neem-bordered school frontage.
                </p>
                <div className="campus-feature-tags">
                  <span className="campus-feature-tag">Multi-Storey Wings</span>
                  <span className="campus-feature-tag">Classroom Instruction Rooms</span>
                  <span className="campus-feature-tag">Central Assembly Ground</span>
                </div>
              </div>
            </article>

            {/* Facility 02: Physics & Practical Science Laboratories */}
            <article className="campus-infra-split" data-reveal="fade-up">
              <div className="campus-split-media">
                <span className="campus-media-chip">02 · Science Laboratories</span>
                <SafeImage
                  src={IMAGES.physicsLabWide}
                  alt="Victory School students conducting guided physics and electrical circuit practicals inside the science laboratory"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="campus-split-body">
                <span className="campus-feature-num">Laboratory Wing</span>
                <h4 className="campus-feature-title">Physics &amp; Practical Science Laboratory</h4>
                <p className="campus-feature-desc">
                  Equipped with dedicated multi-bench apparatus stations for electrical circuit testing, optical spectrometry, and teacher-guided investigations.
                </p>
                <div className="campus-feature-tags">
                  <span className="campus-feature-tag">Practical Benches</span>
                  <span className="campus-feature-tag">Optics &amp; Electrical Kits</span>
                  <span className="campus-feature-tag">Faculty Supervision</span>
                </div>
              </div>
            </article>

            {/* Facility 03: Computer Laboratory */}
            <article className="campus-infra-split is-reversed" data-reveal="fade-up">
              <div className="campus-split-media">
                <span className="campus-media-chip">03 · Computing Room</span>
                <SafeImage
                  src={IMAGES.computerLab}
                  alt="Victory School students learning on desktop monitors and digital tablets in the school computer room"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="campus-split-body">
                <span className="campus-feature-num">Digital Learning</span>
                <h4 className="campus-feature-title">Computer Room &amp; Workstation Tables</h4>
                <p className="campus-feature-desc">
                  Dedicated computing space fitted with desktop monitors along wall worktables and collaborative center tables for digital studies.
                </p>
                <div className="campus-feature-tags">
                  <span className="campus-feature-tag">Desktop Workstations</span>
                  <span className="campus-feature-tag">Collaborative Benches</span>
                  <span className="campus-feature-tag">Chalkboard Instruction</span>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* B. DEDICATED SPORTS & PHYSICAL DEVELOPMENT SHOWCASE */}
        <div className="campus-sports-band" id="campusSportsShowcase">
          <div className="campus-sub-header" data-reveal="fade-up">
            <div>
              <span className="campus-sub-kicker">Part B · Athletic &amp; Co-Curricular Vigour</span>
              <h3 className="campus-sub-title">SPORTS &amp; PHYSICAL DEVELOPMENT</h3>
              <p className="campus-sub-lead">Building Confidence Beyond the Classroom.</p>
            </div>
          </div>

          <div className="sports-showcase-grid" data-reveal-group>
            {/* Verified Facility 1: Indoor Table Tennis Arena */}
            <article className="sports-facility-card sports-facility-featured" data-reveal="fade-up">
              <div className="sports-card-photo">
                <span className="sports-card-badge">Indoor Arena</span>
                <SafeImage
                  src={IMAGES.tableTennis}
                  alt="Victory School students playing table tennis inside the multi-table indoor sports hall"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="sports-card-body">
                <h4 className="sports-card-title">Indoor Table Tennis Hall</h4>
                <p className="sports-card-desc">
                  Multiple regulation indoor table tennis tables and agility footwork floor markings allow students to train reflexes, coordination, and focused match play.
                </p>
              </div>
            </article>

            {/* Verified Facilities 2 & 3: Outdoor Playground & Silambam Martial Arts */}
            <div className="sports-secondary-col">
              <article className="sports-facility-card" data-reveal="fade-up">
                <div className="sports-card-photo">
                  <span className="sports-card-badge">Outdoor Ground</span>
                  <SafeImage
                    src={IMAGES.marchpastField}
                    alt="Victory School students marching in physical drill formation across the open outdoor sports ground"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="sports-card-body">
                  <h4 className="sports-card-title">Outdoor Athletics &amp; Sports Ground</h4>
                  <p className="sports-card-desc">
                    Expansive open school grounds hosting morning physical drills, outdoor court games, and annual parade formations.
                  </p>
                </div>
              </article>

              <article className="sports-facility-card" data-reveal="fade-up">
                <div className="sports-card-photo">
                  <span className="sports-card-badge">Martial Arts</span>
                  <SafeImage
                    src={IMAGES.silambam}
                    alt="Victory School students practicing traditional Silambam bamboo staff discipline on the campus ground"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="sports-card-body">
                  <h4 className="sports-card-title">Silambam &amp; Martial Arts Training</h4>
                  <p className="sports-card-desc">
                    Supervised outdoor traditional Tamil Silambam and martial arts practice fostering balance, posture, and self-discipline.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>

        {/* C. SCHOOL TRANSPORTATION + SCROLL-CONTROLLED BUS JOURNEY */}
        <div className="campus-experience-block" id="campusTransportShowcase">
          <div className="campus-transport-intro" data-reveal="fade-up">
            <div className="transport-copy-col">
              <span className="campus-sub-kicker" style={{ color: '#0369A1' }}>Part C · Campus Commute</span>
              <h3 className="campus-sub-title">SCHOOL TRANSPORTATION</h3>
              <p className="campus-sub-lead">
                Our dedicated school buses park right along the main academic frontage and campus boarding yard, giving families a safe, organized morning arrival and afternoon departure experience.
              </p>
              <div className="campus-feature-tags" style={{ marginTop: 4 }}>
                <span
                  className="campus-feature-tag"
                  style={{ background: 'rgba(3,105,161,0.09)', borderColor: 'rgba(3,105,161,0.22)', color: '#0E2346' }}
                >
                  Dedicated Campus Fleet
                </span>
                <span
                  className="campus-feature-tag"
                  style={{ background: 'rgba(3,105,161,0.09)', borderColor: 'rgba(3,105,161,0.22)', color: '#0E2346' }}
                >
                  Designated Boarding Yard
                </span>
              </div>
            </div>

            {/* Asymmetric Dominant + Supporting Photo Composition */}
            <div className="transport-asymmetric-stage" aria-label="Verified Campus School Bus Fleet Photographs">
              <figure className="transport-dominant-card">
                <SafeImage
                  src={IMAGES.transportFleetFront}
                  alt="Victory School yellow bus fleet parked side by side in front of the main academic block"
                  loading="eager"
                  decoding="async"
                />
                <figcaption className="transport-photo-badge">Campus Bus Fleet · Main Driveway</figcaption>
              </figure>
              <figure className="transport-supporting-card">
                <SafeImage
                  src={IMAGES.transportBusGrounds}
                  alt="Victory School yellow bus beside the campus boarding grounds and main school building"
                  loading="eager"
                  decoding="async"
                />
                <figcaption className="transport-photo-badge">School Boarding Yard</figcaption>
              </figure>
            </div>
          </div>

          {/* Pinned Deterministic Scroll-Controlled School Bus Journey */}
          <div className="campus-bus-pin-wrapper" id="campusBusPinWrap">
            <div className="campus-bus-sticky">
              <div className="bus-showcase-grid">
                {/* LEFT BOX: Scroll-Animated Authentic School Bus Photographs + Stage Narration */}
                <div className="bus-left-photo-box" id="busLeftPhotoBox">
                  <div className="bus-photo-animate-frame" aria-label="Scroll-animated Victory School bus photographs">
                    <div className="bus-photo-slide-layer is-fleet" id="busPhotoLayerFleet">
                      <SafeImage
                        src={IMAGES.transportFleetFront}
                        alt="Victory School yellow bus fleet parked on main driveway"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <div className="bus-photo-slide-layer is-yard" id="busPhotoLayerYard" style={{ opacity: 0 }}>
                      <SafeImage
                        src={IMAGES.transportBusGrounds}
                        alt="Victory School yellow bus arriving at campus boarding yard"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <div className="bus-photo-chip">
                      <span className="bus-photo-chip-dot" aria-hidden="true" />
                      <span id="busPhotoChipText">
                        {busStage >= 2 ? 'School Boarding Yard · Campus Arrival' : 'Campus Fleet · Main Driveway'}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`bus-story-overlay${activeStage.highlight ? ' is-highlight' : ''}`}
                    id="busStoryOverlay"
                    aria-live="polite"
                  >
                    <span className="bus-stage-pill" id="busStagePill">{activeStage.pill}</span>
                    <h4 className="bus-stage-headline" id="busStageHeadline">{activeStage.headline}</h4>
                    <p className="bus-stage-copy" id="busStageCopy">{activeStage.copy}</p>
                  </div>
                </div>

                <div className="campus-bus-scene" id="campusBusScene" role="region" aria-label="Scroll-Controlled School Bus Animation">
                  {/* Parallax Landscape & School Trees (Balanced Horizon) */}
                  <div className="bus-scenery-layer" id="busSceneryLayer" aria-hidden="true">
                    <svg className="bus-scenery-svg" viewBox="0 0 1400 400" preserveAspectRatio="xMidYMax slice">
                      {/* Soft Pearl Clouds Framed Below Overlay */}
                      <ellipse cx="780" cy="74" rx="92" ry="22" fill="#FFFFFF" opacity="0.88" />
                      <ellipse cx="825" cy="64" rx="54" ry="20" fill="#FFFFFF" opacity="0.92" />
                      <ellipse cx="1160" cy="96" rx="82" ry="20" fill="#FFFFFF" opacity="0.84" />
                      <ellipse cx="520" cy="122" rx="68" ry="17" fill="#FFFFFF" opacity="0.72" />
                      {/* Soft Rolling Horizon Hills & Distant Campus Ridge */}
                      <path d="M0 308 Q250 226 540 274 T1030 258 T1400 282 L1400 400 L0 400 Z" fill="#D4E6F6" />
                      <path d="M0 332 Q310 264 670 308 T1400 300 L1400 400 L0 400 Z" fill="#C4DCF1" />
                      {/* Subtle School Campus Silhouette on Right Approach */}
                      <rect x="995" y="274" width="138" height="44" rx="4" fill="#E8F1FA" stroke="#B7CFE6" strokeWidth="1.5" />
                      <rect x="1012" y="286" width="16" height="14" rx="2" fill="#93C5FD" opacity="0.75" />
                      <rect x="1040" y="286" width="16" height="14" rx="2" fill="#93C5FD" opacity="0.75" />
                      <rect x="1068" y="286" width="16" height="14" rx="2" fill="#93C5FD" opacity="0.75" />
                      <rect x="1096" y="286" width="16" height="14" rx="2" fill="#93C5FD" opacity="0.75" />
                      {/* Right Exit School Gate Pillar Silhouette */}
                      <g opacity="0.94">
                        <rect x="1186" y="226" width="14" height="100" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
                        <rect x="1238" y="226" width="14" height="100" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
                        <rect x="1180" y="210" width="78" height="18" rx="4" fill="#0E2346" />
                        <text x="1219" y="222" textAnchor="middle" fill="#FEF08A" fontFamily="sans-serif" fontSize="8" fontWeight="800" letterSpacing="1.2">GATE</text>
                      </g>
                      {/* Stylized Clean Green Trees Along Route */}
                      <g opacity="0.95">
                        <rect x="148" y="252" width="12" height="70" rx="4" fill="#5D4037" />
                        <circle cx="154" cy="230" r="36" fill="#2E7D32" />
                        <circle cx="132" cy="242" r="24" fill="#388E3C" />
                        <circle cx="176" cy="242" r="24" fill="#43A047" />

                        <rect x="462" y="264" width="10" height="58" rx="4" fill="#5D4037" />
                        <circle cx="467" cy="244" r="30" fill="#388E3C" />
                        <circle cx="448" cy="256" r="20" fill="#4CAF50" />

                        <rect x="928" y="248" width="12" height="74" rx="4" fill="#5D4037" />
                        <circle cx="934" cy="226" r="38" fill="#2E7D32" />
                        <circle cx="910" cy="238" r="25" fill="#388E3C" />
                        <circle cx="958" cy="238" r="25" fill="#43A047" />

                        <rect x="1298" y="262" width="10" height="60" rx="4" fill="#5D4037" />
                        <circle cx="1303" cy="242" r="29" fill="#388E3C" />
                      </g>
                    </svg>
                  </div>

                  {/* School Boarding Stop Sign / Shelter */}
                  <div className="bus-stop-shelter" aria-hidden="true">
                    <svg viewBox="0 0 120 120" width="100%" height="100%">
                      <rect x="18" y="38" width="76" height="82" rx="8" fill="#FFFFFF" opacity="0.72" stroke="#94A3B8" strokeWidth="2" />
                      <path d="M10 38 L104 38 L96 26 L18 26 Z" fill="#0E2346" />
                      <rect x="102" y="20" width="5" height="100" rx="2.5" fill="#475569" />
                      <circle cx="104.5" cy="18" r="14" fill="#0369A1" stroke="#FFFFFF" strokeWidth="2.5" />
                      <text x="104.5" y="21.5" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="8.5" fontWeight="800">STOP</text>
                      <rect x="30" y="76" width="50" height="10" rx="4" fill="#0284C7" />
                      <rect x="34" y="86" width="5" height="24" fill="#475569" />
                      <rect x="71" y="86" width="5" height="24" fill="#475569" />
                    </svg>
                  </div>

                  {/* Horizontal Asphalt Road & Animated Markings */}
                  <div className="bus-road-deck" aria-hidden="true">
                    <div className="bus-road-markings" id="busRoadMarkings" />
                  </div>

                  {/* Layered 3D Cartoon-Style Illustrated Victory School Bus */}
                  <div className="campus-bus-vehicle" id="campusBusVehicle">
                    <svg className="campus-bus-svg" viewBox="0 0 360 185" aria-label="Illustrated Yellow Victory School Bus">
                      <defs>
                        <linearGradient id="busBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#FDE047" />
                          <stop offset="48%" stopColor="#FACC15" />
                          <stop offset="100%" stopColor="#D97706" />
                        </linearGradient>
                        <linearGradient id="busWindowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0F2D48" />
                          <stop offset="65%" stopColor="#1E3A8A" />
                          <stop offset="100%" stopColor="#0C1E38" />
                        </linearGradient>
                        <linearGradient id="busRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#F8FAFC" />
                          <stop offset="100%" stopColor="#94A3B8" />
                        </linearGradient>
                      </defs>

                      {/* Soft Elliptical Ground Shadow */}
                      <ellipse cx="180" cy="171" rx="154" ry="11" fill="#0F172A" opacity="0.22" />

                      {/* Amber Roof Beacon & Vent */}
                      <rect x="64" y="18" width="46" height="9" rx="4.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                      <rect x="234" y="16" width="18" height="10" rx="5" fill="#F59E0B" />

                      {/* Rounded 3D Bus Shell */}
                      <path
                        d="M22 62 C22 36 40 24 68 24 L276 24 C298 24 312 36 318 58 L328 92 C338 96 344 106 344 118 L344 146 C344 152 339 156 332 156 L26 156 C18 156 14 150 14 142 L14 82 C14 70 18 64 22 62 Z"
                        fill="url(#busBodyGrad)"
                        stroke="#92400E"
                        strokeWidth="2"
                      />

                      {/* Top Roof Specular Highlight */}
                      <path d="M52 29 L274 29 C286 29 296 34 300 41 L42 41 C45 33 48 29 52 29 Z" fill="#FEF9C3" opacity="0.72" />

                      {/* Navy-Blue Window Band & Deep Blue Tinted Glass */}
                      <rect x="28" y="45" width="48" height="40" rx="8" fill="url(#busWindowGrad)" />
                      <rect x="84" y="45" width="48" height="40" rx="8" fill="url(#busWindowGrad)" />
                      <rect x="140" y="45" width="48" height="40" rx="8" fill="url(#busWindowGrad)" />
                      <rect x="196" y="45" width="48" height="40" rx="8" fill="url(#busWindowGrad)" />
                      {/* Front Angled Driver Windshield */}
                      <path d="M254 45 L292 45 C301 45 308 52 311 63 L316 85 L254 85 Z" fill="url(#busWindowGrad)" />

                      {/* Window Glass Reflections */}
                      <polygon points="34,49 48,49 36,81 29,81" fill="#FFFFFF" opacity="0.22" />
                      <polygon points="90,49 104,49 92,81 85,81" fill="#FFFFFF" opacity="0.22" />
                      <polygon points="146,49 160,49 148,81 141,81" fill="#FFFFFF" opacity="0.22" />
                      <polygon points="202,49 216,49 204,81 197,81" fill="#FFFFFF" opacity="0.22" />
                      <polygon points="264,49 282,49 266,81 258,81" fill="#FFFFFF" opacity="0.28" />

                      {/* Passenger Folding Door */}
                      <rect x="252" y="92" width="32" height="58" rx="4" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />
                      <rect x="257" y="96" width="10" height="22" rx="2" fill="#1E3A8A" />
                      <rect x="270" y="96" width="10" height="22" rx="2" fill="#1E3A8A" />

                      {/* Navy Institutional Belt Stripe */}
                      <rect x="16" y="96" width="232" height="22" rx="3" fill="#0E2346" />
                      <text
                        x="132"
                        y="111"
                        textAnchor="middle"
                        fill="#FEF08A"
                        fontFamily="sans-serif"
                        fontSize="11.5"
                        fontWeight="800"
                        letterSpacing="2.4"
                      >
                        VICTORY SCHOOL BUS
                      </text>

                      {/* Bumpers, Headlight & Taillight */}
                      <rect x="10" y="140" width="28" height="12" rx="5" fill="#1E293B" />
                      <rect x="320" y="138" width="28" height="14" rx="6" fill="#1E293B" />
                      <rect x="16" y="122" width="11" height="12" rx="3" fill="#EF4444" />
                      <ellipse cx="337" cy="118" rx="6" ry="9" fill="#FEF9C3" stroke="#D97706" strokeWidth="1.5" />
                      <rect x="330" y="128" width="12" height="6" rx="2" fill="#F97316" />

                      {/* Wheel Arch Cutouts */}
                      <path d="M52 156 A32 32 0 0 1 116 156 Z" fill="#0F172A" />
                      <path d="M254 156 A32 32 0 0 1 318 156 Z" fill="#0F172A" />

                      {/* Rear Rotating Wheel Group */}
                      <g id="busWheelRear" className="bus-wheel-spin">
                        <circle cx="84" cy="154" r="24" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
                        <circle cx="84" cy="154" r="14" fill="url(#busRimGrad)" stroke="#475569" strokeWidth="1.5" />
                        <line x1="84" y1="140" x2="84" y2="168" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
                        <line x1="70" y1="154" x2="98" y2="154" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
                        <line x1="74" y1="144" x2="94" y2="164" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
                        <circle cx="84" cy="154" r="4.5" fill="#0E2346" />
                      </g>

                      {/* Front Rotating Wheel Group */}
                      <g id="busWheelFront" className="bus-wheel-spin">
                        <circle cx="286" cy="154" r="24" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
                        <circle cx="286" cy="154" r="14" fill="url(#busRimGrad)" stroke="#475569" strokeWidth="1.5" />
                        <line x1="286" y1="140" x2="286" y2="168" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
                        <line x1="272" y1="154" x2="300" y2="154" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
                        <line x1="276" y1="144" x2="296" y2="164" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
                        <circle cx="286" cy="154" r="4.5" fill="#0E2346" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>

              {/* 4-Stage Scroll Journey Progress Bar */}
              <div className="bus-progress-bar-row" id="busProgressBarRow" aria-hidden="true">
                <span className={`bus-progress-step${busStage >= 0 ? ' is-active' : ''}`} data-bus-step="0">01 Enter</span>
                <span className={`bus-progress-step${busStage >= 1 ? ' is-active' : ''}`} data-bus-step="1">02 Roll</span>
                <div className="bus-route-meter">
                  <div className="bus-route-meter-fill" id="busRouteMeterFill" />
                </div>
                <span className={`bus-progress-step${busStage >= 2 ? ' is-active' : ''}`} data-bus-step="2">03 School Stop</span>
                <span className={`bus-progress-step${busStage >= 3 ? ' is-active' : ''}`} data-bus-step="3">04 Complete</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
