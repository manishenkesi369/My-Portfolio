
import {
  Mail,
  Code,
  GraduationCap,
  Award
} from "lucide-react";

import Navbar from "./Navbar.jsx";
import SectionHeading from "./SectionHeading.jsx";

import {
  profile,
  skills,
  projects,
  education,
  achievements
} from "./data";

function App() {
  return (
    <>
      <Navbar />

      {/* HOME */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="intro">HELLO, I'M</p>
          <h1>{profile.name}<span>.</span></h1>
          <h2>{profile.role}</h2>

          <p className="hero-description">
            {profile.about}
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View My Work
            </a>
            <a href="#contact" className="btn outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <Code size={90} />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <SectionHeading title="About Me" />

        <div className="about-card">
          <h3>Curious Mind. Continuous Learner.</h3>
          <p>{profile.about}</p>
          <p>
            I am interested in software development,
            programming and exploring emerging technologies.
            My goal is to become a skilled developer by
            continuously learning and building projects.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <SectionHeading title="My Skills" />

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <Code size={24} />
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <SectionHeading title="My Projects" />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-icon">
                <Code size={30} />
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tags">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <SectionHeading title="Education" />

        <div className="education-list">
          {education.map((item, index) => (
            <div className="education-card" key={index}>
              <GraduationCap size={30} />

              <div>
                <h3>{item.institution}</h3>
                <p>{item.qualification}</p>
                <p>{item.location}</p>
                <strong>{item.score}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certificates" className="section">
        <SectionHeading title="My Certifications" />

        <div className="skills-grid">
          {achievements.map((certificate, index) => (
            <div className="skill-card" key={index}>
              <Award size={24} />
              <h3>{certificate}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <SectionHeading title="Let's Connect" />

        <p>
          Interested in connecting, collaborating or
          discussing technology? Feel free to reach out.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="contact-link"
        >
          <Mail size={20} />
          {profile.email}
        </a>

        <div className="social-links">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>
          © {new Date().getFullYear()} {profile.name}.
          Built with React.js.
        </p>
      </footer>
    </>
  );
}

export default App;
