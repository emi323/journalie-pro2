import React from "react";
import Header from "../components/Header";

const skills = [
  ["orient", "Somatic", "Orient to the room"],
  ["defusion", "ACT", "Use one defusion phrase"],
  ["response", "OCD", "Delay one compulsion"],
  ["stop", "DBT", "Practise STOP"],
  ["thought", "CBT", "Check one thought"],
  ["part", "IFS", "Ask a part one curious question"],
] as const;

type Props = {
  checks: Record<string, boolean>;
  onToggle: (key: string) => void;
};

export default function Skills({ checks, onToggle }: Props) {
  return (
    <main className="mx-auto max-w-4xl p-6 md:p-8">
      <Header
        title="Daily skills"
        subtitle="This is a menu, not a requirement. One small practice is enough."
      />

      <div className="space-y-3">
        {skills.map(([key, area, title]) => (
          <label key={key} className="card cursor-pointer border border-base-300 bg-base-100">
            <div className="card-body flex-row items-center gap-4">
              <input
                type="checkbox"
                className="checkbox checkbox-primary"
                checked={Boolean(checks[key])}
                onChange={() => onToggle(key)}
              />
              <div>
                <span className="badge badge-ghost">{area}</span>
                <h3 className="mt-2 font-semibold">{title}</h3>
              </div>
            </div>
          </label>
        ))}
      </div>
    </main>
  );
}
