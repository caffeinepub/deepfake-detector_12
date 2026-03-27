import type { ReactNode } from "react";

interface PortfolioSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function PortfolioSection({
  id,
  title,
  children,
}: PortfolioSectionProps) {
  return (
    <section id={id} className="portfolio-section">
      <div className="container-custom">
        <h2 className="section-title">{title}</h2>
        {children}
      </div>
    </section>
  );
}
