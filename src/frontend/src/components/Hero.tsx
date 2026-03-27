import { portfolioContent } from "./data/portfolioContent";

export function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background" />
      <div className="container-custom">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm{" "}
              <span className="text-accent">{portfolioContent.name}</span>
            </h1>
            <p className="hero-subtitle">{portfolioContent.role}</p>
            <p className="hero-description">{portfolioContent.tagline}</p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">
                Get in Touch
              </a>
              <a href="#projects" className="btn-secondary">
                View Projects
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="/assets/generated/student-avatar.dim_512x512.png"
              alt={`${portfolioContent.name} - B.Tech Student`}
              className="avatar-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
