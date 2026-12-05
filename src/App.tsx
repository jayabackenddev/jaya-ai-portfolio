
import AnimatedBackground from "./components/AnimatedBackground";
import AIExpertise from "./components/AIExpertise";
import Chatbot from "./components/Chatbot";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  Code2,
  BrainCircuit,
  Database,
  Server,
  Cloud,
  ShieldCheck,
  Workflow,
  GraduationCap,
  Menu,
  X
} from "lucide-react";

import { useState } from "react";

import {
  profile,
  experiences,
  projects,
  skillGroups,
  education,
  certifications
} from "./data";

const icons = [
  Code2,
  Server,
  BrainCircuit,
  Workflow,
  Database,
  Code2,
  Cloud,
  ShieldCheck
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">

      <AnimatedBackground />

      <main>

        {/* NAVBAR */}
        <header className="navbar">
          <a className="logo" href="#home">
            Jaya<span>.</span>
          </a>

          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? "nav open" : "nav"}>
            {[
              "About",
              "Experience",
              "Projects",
              "Skills",
              "Coding",
              "Education",
              "Contact"
            ].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
        </header>

        {/* HERO */}
        <section className="hero" id="home">

          <div className="hero-content">
            <span className="eyebrow">
              AI SOFTWARE ENGINEER · OPEN TO WORK
            </span>

            <h1>
              Building intelligent
              <br />
              <em>AI-powered systems.</em>
            </h1>

            <p>
              I'm Jaya — an AI Software Engineer focused on Python backend
              development, RAG pipelines, agentic AI and full-stack applications.
            </p>

            <div className="hero-buttons">
              <a className="btn primary" href="#projects">
                Explore Projects <ArrowUpRight />
              </a>

              <a className="btn secondary" href="#contact">
                Contact Me <Mail />
              </a>
            </div>

            <div className="socials">
              <a href={profile.leetcode} target="_blank" rel="noreferrer">
                LeetCode <ArrowUpRight />
              </a>

              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight />
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="profile-card">
              <div className="profile-photo">
                <img
                  src="/jaya-profile.png"
                  alt="Jaya"
                  onError={e => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span>J</span>
              </div>

              <h2>Jaya</h2>
              <p>AI Software Engineer</p>

              <div className="profile-tags">
                <span>Python</span>
                <span>RAG</span>
                <span>Agents</span>
              </div>
            </div>

            <span className="float-tag tag-one">
              ✦ Generative AI
            </span>

            <span className="float-tag tag-two">
              ✧ Agentic Systems
            </span>
          </div>

        </section>

        {/* MARQUEE */}
        <div className="marquee">
          PYTHON ✦ FASTAPI ✦ RAG ✦ LANGGRAPH ✦ MULTI-AGENT AI ✦ REACT ✦
        </div>

        {/* ABOUT */}
        <section className="section about" id="about">
          <span className="eyebrow">01 / ABOUT ME</span>

          <h2>
            Curious by nature.
            <br />
            <em>Engineer by practice.</em>
          </h2>

          <div className="about-copy">
            <p>
              AI Software Engineer with internship and full-time experience
              building Python backend services, RAG pipelines and agentic AI
              applications.
            </p>

            <p>
              I enjoy developing document intelligence workflows, integrating
              language models, designing structured APIs and exploring
              privacy-first AI systems.
            </p>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section experience" id="experience">
          <span className="eyebrow">02 / EXPERIENCE</span>

          <h2>
            My professional <em>journey.</em>
          </h2>

          <div className="timeline">
            {experiences.map((job, i) => (
              <article className="job-card" key={job.company}>
                <div className="job-number">0{i + 1}</div>

                <div className="job-content">
                  <span className="job-date">
                    {job.period} · {job.location}
                  </span>

                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>

                  <ul>
                    {job.bullets.map(b => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects" id="projects">
          <span className="eyebrow">03 / SELECTED WORK</span>

          <h2>
            Projects built with <em>purpose.</em>
          </h2>

          <div className="project-grid">
            {projects.map((project, i) => (
              <article
                className={`project-card project-${i + 1}`}
                key={project.name}
              >
                <span className="project-number">
                  PROJECT / 0{i + 1}
                </span>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <ul>
                  {project.features.map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <div className="tech-tags">
                  {project.stack.map(s => (
                    <span key={s}>{s}</span>
                  ))}
                </div>

                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub Profile <ArrowUpRight />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* AI EXPERTISE */}
        <AIExpertise />

        {/* SKILLS */}
        <section className="section skills" id="skills">
          <span className="eyebrow">04 / TECHNICAL TOOLKIT</span>

          <h2>
            Skills & <em>technologies.</em>
          </h2>

          <div className="skill-grid">
            {skillGroups.map((group, i) => {
              const Icon = icons[i];

              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-heading">
                    <Icon />
                    <h3>{group.title}</h3>
                  </div>

                  <div className="skill-tags">
                    {group.skills.map(skill => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section education" id="education">
          <span className="eyebrow">
            05 / EDUCATION & CERTIFICATIONS
          </span>

          <h2>
            Learning is <em>continuous.</em>
          </h2>

          <div className="education-grid">
            <article className="education-card">
              <GraduationCap />

              <span>{education.period}</span>

              <h3>{education.degree}</h3>

              <p>{education.institute}</p>

              <p>
                {education.location} · CGPA: {education.cgpa}
              </p>
            </article>

            <article className="education-card">
              <BrainCircuit />

              <span>CERTIFICATIONS</span>

              <h3>Continuous learning</h3>

              {certifications.map(c => (
                <p key={c}>✦ {c}</p>
              ))}
            </article>
          </div>
        </section>

              {/* CONTACT */}
              <section className="contact" id="contact">
                <div className="contact-content">
                  <span className="eyebrow">06 / LET'S CONNECT</span>

                  <h2>
                    Let's build something
                    <br />
                    <em>meaningful.</em>
                  </h2>

                  <p>
                    Open to AI Software Engineer, GenAI Engineer, Backend and
                    Full-Stack opportunities.
                  </p>

                  <a className="btn cream" href={`mailto:${profile.email}`}>
                    <Mail /> Email me
                  </a>
                </div>
                

                <div className="contact-links">
                  <a href={`mailto:${profile.email}`}>
                    <Mail /> {profile.email}
                  </a>

                  <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>
                    <Phone size={16} />
                    {profile.phone}
                  </a>

                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Github /> GitHub
                  </a>

                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin /> LinkedIn
                  </a>
                </div>
              </section>
              {/* LEETCODE / CODING PROFILE */}
      <section className="section coding-section" id="coding">
        <div className="section-heading">
          <span className="eyebrow">CODING / PROBLEM SOLVING</span>

          <h2>
            Beyond development.
            <br />
            <em>Strengthening logic.</em>
          </h2>

          <p>
            Practicing data structures, algorithms and problem-solving
            through consistent coding challenges.
          </p>
        </div>

        <div className="coding-grid">
          <div className="coding-card">
            <div className="coding-card-top">
              <div className="coding-icon">
                <Code2 size={26} />
              </div>

              <span className="coding-label">CODING PROFILE / 01</span>
            </div>

            <h3>LeetCode</h3>

            <p>
              Solving algorithmic problems using Python and Java,
              with a focus on logical thinking, data structures
              and efficient solutions.
            </p>

            <div className="coding-tags">
              <span>Python 3</span>
              <span>Java</span>
              <span>Data Structures</span>
              <span>Algorithms</span>
            </div>

            <a
              href="https://leetcode.com/u/jaya_ai_tech/"
              target="_blank"
              rel="noreferrer"
              className="coding-link"
            >
              View LeetCode Profile
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

        {/* FOOTER */}
        <footer>
          © 2026 Jaya · Designed with intention · Built with React
        </footer>

      </main>

      {/* FLOATING CHATBOT */}
      <Chatbot />

    </div>
  );
}
