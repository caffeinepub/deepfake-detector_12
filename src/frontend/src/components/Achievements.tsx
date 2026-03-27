import { Award, Calendar } from "lucide-react";
import { PortfolioSection } from "./PortfolioSection";
import { portfolioContent } from "./data/portfolioContent";

export function Achievements() {
  return (
    <PortfolioSection id="achievements" title="Achievements & Certifications">
      <div className="achievements-grid">
        {portfolioContent.achievements.map((achievement) => (
          <article key={achievement.title} className="achievement-card">
            <div className="achievement-icon">
              <Award className="w-6 h-6" />
            </div>
            <div className="achievement-content">
              <h3 className="achievement-title">{achievement.title}</h3>
              <p className="achievement-issuer">{achievement.issuer}</p>
              {achievement.date && (
                <p className="achievement-date">
                  <Calendar className="w-4 h-4" />
                  {achievement.date}
                </p>
              )}
              {achievement.description && (
                <p className="achievement-description">
                  {achievement.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </PortfolioSection>
  );
}
