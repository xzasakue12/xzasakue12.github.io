import {
  Briefcase,
  Download,
  GraduationCap,
  Languages,
  Printer,
  Wrench,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  LANGUAGES_SPOKEN,
  Lang,
  PROFILE,
  SKILL_GROUPS,
  UI_COPY,
} from '../data/portfolio';
import { handleMagneticMove, resetMagnetic } from '../lib/pointer';

interface ResumeSectionProps {
  lang: Lang;
}

function formatDuration(startYM: string, endYM: string | null, lang: Lang): string {
  const [sy, sm] = startYM.split('-').map(Number);
  const now = new Date();
  const [ey, em] = endYM
    ? endYM.split('-').map(Number)
    : [now.getFullYear(), now.getMonth() + 1];

  const totalMonths = Math.max(1, (ey - sy) * 12 + (em - sm) + (endYM ? 0 : 1));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (lang === 'th') {
    if (years > 0 && months > 0) return `${years} ปี ${months} เดือน`;
    if (years > 0) return `${years} ปี`;
    return `${months} เดือน`;
  }

  if (years > 0 && months > 0) {
    return `${years} ${years === 1 ? 'yr' : 'yrs'} ${months} ${months === 1 ? 'mo' : 'mos'}`;
  }
  if (years > 0) return `${years} ${years === 1 ? 'yr' : 'yrs'}`;
  return `${months} ${months === 1 ? 'mo' : 'mos'}`;
}

export function ResumeSection({ lang }: ResumeSectionProps) {
  return (
    <article className="section-fade">
      <header className="section-header">
        <h2 className="section-title">{UI_COPY.resume.title[lang]}</h2>
      </header>

      {/* Experience */}
      <section className="timeline-block" aria-labelledby="experience-heading">
        <h3 id="experience-heading" className="subsection-title">
          <span className="icon-box" aria-hidden="true">
            <Briefcase size={18} />
          </span>
          {UI_COPY.resume.experience[lang]}
        </h3>

        <ol className="timeline-list">
          {EXPERIENCE.map((item) => (
            <li key={item.id} className="timeline-item">
              <h4 className="timeline-role">{item.role[lang]}</h4>
              <p className="timeline-company">{item.company}</p>
              <div className="timeline-meta">
                <span className="timeline-period">
                  {item.periodLabel[lang]} ·{' '}
                  {formatDuration(item.startYM, item.endYM, lang)}
                </span>
                <span className="timeline-location">· {item.location[lang]}</span>
              </div>
              <ul className="timeline-bullets">
                {item.bullets[lang].map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Education */}
      <section className="timeline-block" aria-labelledby="education-heading">
        <h3 id="education-heading" className="subsection-title">
          <span className="icon-box" aria-hidden="true">
            <GraduationCap size={18} />
          </span>
          {UI_COPY.resume.education[lang]}
        </h3>

        <ol className="timeline-list">
          {EDUCATION.map((edu) => (
            <li key={edu.id} className="timeline-item">
              <h4 className="timeline-role">{edu.degree[lang]}</h4>
              <p className="timeline-company">{edu.institution[lang]}</p>
              <div className="timeline-meta">
                <span className="timeline-period">{edu.period}</span>
                <span className="timeline-location">· GPA {edu.gpa}</span>
              </div>
              <ul className="timeline-bullets">
                {edu.highlights[lang].map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Technical Proficiency Matrix */}
      <section aria-labelledby="matrix-heading">
        <h3 id="matrix-heading" className="subsection-title">
          <span className="icon-box" aria-hidden="true">
            <Wrench size={18} />
          </span>
          {UI_COPY.resume.skillMatrix[lang]}
        </h3>

        <div className="skill-matrix-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title.en} className="skill-group-card">
              <h4 className="skill-group-title">{group.title[lang]}</h4>
              <div className="tag-cloud">
                {group.items.map((skill) => (
                  <span key={skill} className="tag-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section aria-labelledby="languages-heading">
        <h3 id="languages-heading" className="subsection-title">
          <span className="icon-box" aria-hidden="true">
            <Languages size={18} />
          </span>
          {UI_COPY.resume.languages[lang]}
        </h3>

        <div className="languages-row">
          {LANGUAGES_SPOKEN.map((item) => (
            <div key={item.name.en} className="language-card">
              <strong>{item.name[lang]}</strong>
              <span className="timeline-location">{item.level[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Download / Print Actions */}
      <div className="resume-actions">
        <a
          href={PROFILE.resumePdfPath}
          download="Natthasit_Chaisaeng_Resume.pdf"
          className="btn-primary"
          onPointerMove={handleMagneticMove}
          onPointerLeave={resetMagnetic}
        >
          <Download size={17} />
          {UI_COPY.resume.downloadCv[lang]}
        </a>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => window.print()}
        >
          <Printer size={17} />
          {UI_COPY.resume.printResume[lang]}
        </button>
      </div>
    </article>
  );
}
