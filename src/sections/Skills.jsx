import SectionHeading from '../components/SectionHeading.jsx';
import SkillGroup from '../components/SkillGroup.jsx';
import { skillGroups } from '../data/skills.js';

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <SectionHeading number="04" eyebrow="Skills" title="Technical toolkit">
          Languages, frameworks, and security tools I am learning and using in coursework and projects.
        </SectionHeading>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <SkillGroup group={group} key={group.category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
