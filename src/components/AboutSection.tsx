import { IMAGES } from '../data/schoolData';
import { SafeImage } from './BrandAssets';

export function AboutSection() {
  return (
    <section id="about" className="section-anchor">
      <div className="container">
        <div className="section-eyebrow glass-clear text-[#5856D6]" data-reveal="fade-in">
          <span>02 · About Victory School</span>
        </div>

        <div className="about-layout">
          <div className="about-album-stack">
            <div className="album-main-card surface-crisp" data-reveal-img>
              <SafeImage
                src={IMAGES.aboutLeadership}
                alt="Victory School faculty assembly and leadership address"
                className="album-main-img"
                style={{ objectPosition: '45% 40%' }}
                fallbackTitle="About Victory School"
                loading="lazy"
              />
            </div>
            <div className="album-floating-badge glass-regular" data-reveal="fade-up">
              <h4 className="text-[1.35rem] font-extrabold text-[#0F2D48]">Excellence</h4>
              <p className="text-[0.78rem] font-semibold text-[#4A5873]">
                Values-Based Education &amp; Student Leadership
              </p>
            </div>
          </div>

          <div className="about-text-content">
            <h2 className="section-heading" data-kinetic-reveal>
              Rooted in Values. Focused on Future Leadership.
            </h2>
            <p className="section-lead mb-6" data-reveal="fade-up">
              Founded to deliver structured, values-based education to students in Chinnalapatti, Dindigul District, Victory Matriculation Higher Secondary School combines moral integrity with guided classroom instruction.
            </p>

            <div className="heritage-timeline" data-reveal-group>
              <div className="milestone-node surface-crisp">
                <span className="milestone-year">Foundation</span>
                <div>
                  <h4 className="text-[0.95rem] font-extrabold text-[#14224A]">Matriculation Foundation</h4>
                  <p className="text-[0.82rem] text-[#4A5873]">
                    Committed to disciplined foundational education and character development.
                  </p>
                </div>
              </div>

              <div className="milestone-node surface-crisp">
                <span className="milestone-year">Curriculum</span>
                <div>
                  <h4 className="text-[0.95rem] font-extrabold text-[#14224A]">Higher Secondary Pathways</h4>
                  <p className="text-[0.82rem] text-[#4A5873]">
                    Progressive schooling through Classes XI and XII [Subject Streams Pending School Confirmation].
                  </p>
                </div>
              </div>

              <div className="milestone-node surface-crisp">
                <span className="milestone-year">Campus</span>
                <div>
                  <h4 className="text-[0.95rem] font-extrabold text-[#14224A]">Learning Facilities</h4>
                  <p className="text-[0.82rem] text-[#4A5873]">
                    Campus buildings with science rooms, computer rooms, indoor table tennis, and co-curricular activities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
