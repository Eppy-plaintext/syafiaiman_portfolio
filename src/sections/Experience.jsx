import SectionHeading from '../components/SectionHeading.jsx';
import { experiences } from '../data/experience.js';

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-inner">
        <SectionHeading number="05" eyebrow="Experience" title="Work experience">
          Early work experience that reflects communication, responsibility, and teamwork.
        </SectionHeading>
        <div className="experience-list">
          {experiences.map((experience) => (
            <article className="experience-card" key={`${experience.role}-${experience.company}`}>
              <div className="experience-heading">
                <div>
                  <h3>{experience.role}</h3>
                  <p>
                    {experience.company}
                    {experience.location ? `, ${experience.location}` : ''}
                  </p>
                </div>
                {experience.duration ? <span>{experience.duration}</span> : null}
              </div>
              <p>{experience.description}</p>
              <ul className="tag-list compact-tags">
                {experience.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
