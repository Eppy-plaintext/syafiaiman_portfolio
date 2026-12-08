import SectionHeading from '../components/SectionHeading.jsx';
import { education } from '../data/education.js';

function Education() {
  return (
    <section className="section compact-section" id="education">
      <div className="section-inner">
        <SectionHeading number="02" eyebrow="Education" title={education.school}>
          {education.location}
        </SectionHeading>
        <article className="education-card">
          <div className="education-main">
            <p className="degree">{education.degree}</p>
            <h3>{education.program}</h3>
            <div className="education-meta">
              <span>{education.status}</span>
              <span>{education.scholarship}</span>
              <span>Expected graduation: {education.expectedGraduation}</span>
            </div>
          </div>
          <div className="coursework">
            <h4>Relevant Coursework</h4>
            <ul className="tag-list compact-tags">
              {education.coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Education;
