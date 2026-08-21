import React from "react";
import { BookOpen, Lightbulb, Sparkles } from "lucide-react";

export type PsychoeducationSection = {
  title: string;
  body: string;
};

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  facts?: string[];
  sections?: PsychoeducationSection[];
};

export default function PsychoeducationPage({
  eyebrow = "Psychoeducation",
  title,
  description,
  facts = [],
  sections = [],
}: Props) {
  return (
    <main className="psycho-page">
      <header className="psycho-header">
        <div className="psycho-icon">
          <BookOpen size={24} strokeWidth={1.8} />
        </div>

        <div>
          <p className="therapy-eyebrow">{eyebrow}</p>

          <h1 className="psycho-title">{title}</h1>

          {description && <p className="psycho-description">{description}</p>}
        </div>
      </header>

      {facts.length > 0 && (
        <section className="psycho-section">
          <div className="psycho-section-heading">
            <Sparkles size={18} />
            <h2>Key facts</h2>
          </div>

          <div className="psycho-fact-grid">
            {facts.map((fact, index) => (
              <article key={`${fact}-${index}`} className="psycho-fact-card">
                <div className="psycho-fact-number">{index + 1}</div>

                <p>{fact}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <section className="psycho-section">
          <div className="psycho-section-heading">
            <Lightbulb size={18} />
            <h2>Learn more</h2>
          </div>

          <div className="psycho-reading-list">
            {sections.map((section) => (
              <article key={section.title} className="psycho-reading-card">
                <h3>{section.title}</h3>

                <p>{section.body}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
