import SectionHeading from '../components/SectionHeading.jsx';
import SkillGroup from '../components/SkillGroup.jsx';
import { skillGroups } from '../data/skills.js';

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <SectionHeading eyebrow="Skills" title="Tools and topics I am working with">
          No percentage bars, just the technologies and areas I am actively learning and using.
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
