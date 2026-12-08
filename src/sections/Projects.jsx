import ProjectCard from '../components/ProjectCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { projects } from '../data/projects.js';

function Projects({ onSelectProject }) {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-inner">
        <SectionHeading number="03" eyebrow="Projects" title="Selected technical projects">
          Projects where I apply concepts from cybersecurity, software development, and artificial
          intelligence to practical problems.
        </SectionHeading>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard project={project} number={index + 1} key={project.id} onSelectProject={onSelectProject} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
