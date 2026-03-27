import { ExternalLink, Github } from "lucide-react";
import { PortfolioSection } from "./PortfolioSection";
import { portfolioContent } from "./data/portfolioContent";

export function Projects() {
  return (
    <PortfolioSection id="projects" title="Projects">
      <div className="projects-grid">
        {portfolioContent.projects.map((project) => (
          <article key={project.title} className="project-card">
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Github className="w-5 h-5" />
                  <span>Code</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} demo`}
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Demo</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </PortfolioSection>
  );
}
