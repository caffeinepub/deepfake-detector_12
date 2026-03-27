import { PortfolioSection } from "./PortfolioSection";
import { portfolioContent } from "./data/portfolioContent";

export function Skills() {
  return (
    <PortfolioSection id="skills" title="Skills">
      <div className="skills-grid">
        {portfolioContent.skills.map((category) => (
          <div key={category.category} className="skill-category">
            <h3 className="skill-category-title">{category.category}</h3>
            <ul className="skill-list">
              {category.items.map((skill) => (
                <li key={skill} className="skill-item">
                  <span className="skill-badge">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PortfolioSection>
  );
}
