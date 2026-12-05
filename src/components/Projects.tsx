
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Search,
  LockKeyhole,
  Code2,
} from "lucide-react";

import { projects } from "../data";

export default function Projects() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    "AI",
    "RAG",
    "Backend",
    "Automation",
    "Frontend",
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = [
        project.name,
        project.category,
        project.description,
        ...(project.stack || []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        project.category.toLowerCase() === filter.toLowerCase();

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <section className="section-wrap section" id="projects">
      <div className="section-heading heading-row">
        <div>
          <p className="eyebrow">03 / SELECTED WORK</p>

          <h2>
            Projects that turn ideas
            <br />
            <span>into applications.</span>
          </h2>

          <p className="section-description">
            A collection of AI, Generative AI, RAG, backend
            engineering and automation projects.
          </p>
        </div>

        <a
          className="text-link"
          href="https://github.com/jayabackenddev?tab=repositories"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={17} />
          View All on GitHub
          <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="project-controls">
        <div className="project-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search projects, technologies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="project-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${
                filter === category ? "active" : ""
              }`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="project-results">
        Showing {filteredProjects.length} of {projects.length} projects
      </div>

      <div className="project-grid">
        {filteredProjects.map((project, index) => {
          const isPrivate = project.visibility === "Private";
          const hasGithub = Boolean(project.github);

          return (
            <article
              className="project-card"
              key={project.name}
            >
              <div className="project-top">
                <span>{project.category}</span>
                {hasGithub && !isPrivate ? (
                  <ArrowUpRight size={20} />
                ) : (
                  <LockKeyhole size={18} />
                )}
              </div>

              <div className="project-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="project-title-row">
                <h3>{project.name}</h3>

                <span
                  className={
                    isPrivate ? "project-private" : "project-public"
                  }
                >
                  {isPrivate ? (
                    <>
                      <LockKeyhole size={12} />
                      Private
                    </>
                  ) : (
                    <>
                      <Github size={12} />
                      Public
                    </>
                  )}
                </span>
              </div>

              <p>{project.description}</p>

              <div className="project-stack">
                {project.stack?.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-card-footer">
                {isPrivate ? (
                  <>
                    <LockKeyhole size={15} />
                    <span>Private Repository</span>
                  </>
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <Code2 size={15} />
                    <span>View Repository</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="project-empty">
          <Search size={28} />
          <h3>No projects found</h3>
          <p>Try another project name or technology.</p>
        </div>
      )}
    </section>
  );
}
