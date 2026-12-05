const roles = [
  {
    date: "2026 · 4 MONTHS",
    title: "AI Software Engineer",
    company: "JHEX",
    description: "Conducted technical training, designed production-style project exercises and supported candidate preparation through mock interviews."
  },
  {
    date: "JAN – JUL 2026",
    title: "Artificial Intelligence Intern",
    company: "Knowforth Tech LLP",
    description: "Worked on RAG pipelines, multi-agent AI workflows, document processing, retrieval, structured outputs and backend API development."
  },
  {
    date: "DEC 2024 – JUN 2025",
    title: "API Testing Intern",
    company: "Avance Globaltech Consultancy Pvt. Ltd.",
    description: "Practised Java and Spring Boot fundamentals and performed manual API testing, regression checks and API validation using Postman."
  }
];

export default function Experience() {
  return (
    <section className="section-wrap section" id="experience">
      <div className="section-heading">
        <p className="eyebrow">02 / EXPERIENCE</p>
        <h2>Where I've <span>learned and contributed.</span></h2>
      </div>
      <div className="timeline">
        {roles.map(role => (
          <article className="timeline-item" key={role.company}>
            <div className="timeline-date">{role.date}</div>
            <div><h3>{role.title}</h3><p className="company">{role.company}</p><p>{role.description}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
