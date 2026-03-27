import { PortfolioSection } from "./PortfolioSection";
import { portfolioContent } from "./data/portfolioContent";

export function About() {
  return (
    <PortfolioSection id="about" title="About Me">
      <div className="about-content">
        <div className="about-image">
          <img
            src="/assets/generated/student-avatar.dim_512x512.png"
            alt={portfolioContent.name}
            className="about-avatar"
          />
        </div>
        <div className="about-text">
          <p className="text-lg leading-relaxed mb-4">
            {portfolioContent.about.intro}
          </p>
          <p className="text-base leading-relaxed mb-4">
            {portfolioContent.about.passion}
          </p>
          <p className="text-base leading-relaxed">
            {portfolioContent.about.goals}
          </p>
        </div>
      </div>
    </PortfolioSection>
  );
}
