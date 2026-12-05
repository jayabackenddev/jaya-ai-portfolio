import { skillGroups } from "../data";

export default function Skills() {
  return (
    <section className="section-wrap section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">04 / TECHNICAL TOOLKIT</p>
        <h2>Tools I use to <span>build and learn.</span></h2>
        <p className="section-note">Skills reflect current experience and learning. Depth of experience varies by technology.</p>
      </div>
      <div className="skills-grid">
        {skillGroups.map(group => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-pills">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
