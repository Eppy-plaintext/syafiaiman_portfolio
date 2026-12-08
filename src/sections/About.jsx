import SectionHeading from '../components/SectionHeading.jsx';
import { profile } from '../data/profile.js';
import { profilePreview } from '../data/imagePreviews.js';

const isPlaceholder = (value) => !value || value.startsWith('YOUR_');

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-inner two-column">
        <div>
          <SectionHeading number="01" eyebrow="About" title="Learning through practical projects">
            I am building technical depth through university coursework, side projects, and hands-on
            practice.
          </SectionHeading>
          <div className="prose">
            <p>
              I am a Malaysian undergraduate studying Computer and Information Security at Sejong
              University in Seoul, South Korea. I am also a {profile.scholarship}.
            </p>
            <p>
              My interests include cybersecurity, software engineering, artificial intelligence,
              machine learning, databases, and web development. I enjoy building projects where I
              can apply concepts that I learn in university to real applications.
            </p>
            <p>
              I am currently looking to gain industry experience through internship opportunities
              and continue developing my technical skills.
            </p>
          </div>
        </div>

        <aside className="profile-card" aria-label="Profile summary" data-spotlight>
          {isPlaceholder(profile.profileImage) ? (
            <div className="photo-placeholder" role="img" aria-label="Professional photo placeholder">
              <span>Professional photo placeholder</span>
            </div>
          ) : (
            <img src={profile.profileImage} {...profilePreview} alt="Syafi Aiman" width="3060" height="4149" loading="lazy" decoding="async" />
          )}
          <div>
            <h3>{profile.name}</h3>
            <p>{profile.title}</p>
            <dl className="profile-facts">
              <div>
                <dt>University</dt>
                <dd>{profile.university}</dd>
              </div>
              <div>
                <dt>Nationality</dt>
                <dd>{profile.nationality}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default About;
