import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { PortfolioSection } from "./PortfolioSection";
import { portfolioContent } from "./data/portfolioContent";

export function Education() {
  return (
    <PortfolioSection id="education" title="Education">
      <div className="education-grid">
        {portfolioContent.education.map((edu) => (
          <article key={edu.institution} className="education-card">
            <div className="education-icon">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div className="education-content">
              <h3 className="education-degree">{edu.degree}</h3>
              <p className="education-institution">{edu.institution}</p>
              <div className="education-meta">
                <span className="meta-item">
                  <Calendar className="w-4 h-4" />
                  {edu.period}
                </span>
                <span className="meta-item">
                  <MapPin className="w-4 h-4" />
                  {edu.location}
                </span>
              </div>
              {edu.grade && (
                <p className="education-grade">Grade: {edu.grade}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </PortfolioSection>
  );
}
