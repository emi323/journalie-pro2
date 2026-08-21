import React from "react";
import { BarChart3, BookOpen, CalendarDays, ListChecks } from "lucide-react";
import Header from "../components/Header";
import type { PageId } from "../components/Sidebar";

type Props = {
  setPage: (page: PageId) => void;
};

export default function Dashboard({ setPage }: Props) {
  const cards = [
    ["journal", "Journal", "Write freely or capture a therapy reflection.", BookOpen, "bg-secondary/10"],
    ["calendar", "Calendar", "Plan appointments, ERP, and skills practice.", CalendarDays, "bg-info/10"],
    ["mood", "Mood check-in", "Track mood, anxiety, and energy.", BarChart3, "bg-warning/10"],
    ["skills", "Daily skills", "Choose one or two optional practices.", ListChecks, "bg-success/10"],
  ] as const;

  return (
    <main className="mx-auto max-w-6xl p-6 md:p-8">
      <Header
        title="What do you need today?"
        subtitle="A pastel therapy workspace for learning, reflection, and small skills practice."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map(([id, title, text, Icon, tone]) => (
          <button
            key={id}
            onClick={() => setPage(id)}
            className={`card ${tone} border border-base-300 text-left shadow-sm hover:shadow-md`}
          >
            <div className="card-body">
              <Icon size={24} />
              <h2 className="card-title">{title}</h2>
              <p className="text-sm opacity-60">{text}</p>
            </div>
          </button>
        ))}
      </section>
    </main>
  );
}
