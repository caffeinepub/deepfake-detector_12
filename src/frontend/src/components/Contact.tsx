import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { SiX } from "react-icons/si";
import { PortfolioSection } from "./PortfolioSection";
import { portfolioContent } from "./data/portfolioContent";

export function Contact() {
  return (
    <PortfolioSection id="contact" title="Get in Touch">
      <div className="contact-content">
        <p className="contact-intro">{portfolioContent.contact.message}</p>
        <div className="contact-grid">
          {portfolioContent.contact.email && (
            <a
              href={`mailto:${portfolioContent.contact.email}`}
              className="contact-card"
            >
              <Mail className="w-6 h-6" />
              <span className="contact-label">Email</span>
              <span className="contact-value">
                {portfolioContent.contact.email}
              </span>
            </a>
          )}
          {portfolioContent.contact.phone && (
            <a
              href={`tel:${portfolioContent.contact.phone}`}
              className="contact-card"
            >
              <Phone className="w-6 h-6" />
              <span className="contact-label">Phone</span>
              <span className="contact-value">
                {portfolioContent.contact.phone}
              </span>
            </a>
          )}
        </div>
        <div className="social-links">
          {portfolioContent.contact.social.github && (
            <a
              href={portfolioContent.contact.social.github}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <Github className="w-6 h-6" />
            </a>
          )}
          {portfolioContent.contact.social.linkedin && (
            <a
              href={portfolioContent.contact.social.linkedin}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          )}
          {portfolioContent.contact.social.twitter && (
            <a
              href={portfolioContent.contact.social.twitter}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter) Profile"
            >
              <SiX className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </PortfolioSection>
  );
}
