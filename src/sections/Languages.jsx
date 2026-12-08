import SectionHeading from '../components/SectionHeading.jsx';
import { languages } from '../data/languages.js';

function Languages() {
  return (
    <section className="section languages-section" id="languages">
      <div className="section-inner">
        <SectionHeading number="06" eyebrow="Languages" title="Languages" />
        <div className="language-grid">
          {languages.map((item) => (
            <article className="language-card" key={item.language}>
              <h3>{item.language}</h3>
              <p>{item.proficiency}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Languages;
