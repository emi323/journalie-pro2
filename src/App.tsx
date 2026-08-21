import React, { useEffect, useState } from "react";

import {
  Activity,
  BarChart3,
  BookOpen,
  Brain,
  CalendarDays,
  CircleDot,
  Compass,
  Dumbbell,
  Flower2,
  ListChecks,
  ListPlus,
  NotebookTabs,
  WalletCards,
  Waves,
} from "lucide-react";

import Sidebar, { type PageId } from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";

import Journal, { type JournalEntry } from "./pages/Journal";

import Calendar, { type CalendarEvent } from "./pages/Calendar";

import Mood, { type MoodEntry } from "./pages/Mood";

import Skills from "./pages/Skills";

import OCD from "./pages/OCD/OCD";
import ACT from "./pages/ACT/ACT";
import DBT from "./pages/DBT/DBT";
import CBT from "./pages/CBT/CBT";
import IFS from "./pages/IFS/IFS";
import Somatic from "./pages/Somatic/Somatic";

import BudgetPage from "./pages/BudgetPage";
import WorksheetBuilder from "./pages/WorksheetBuilder";
import Planner from "./pages/Planner";
import WorkoutPlan from "./pages/WorkoutPlan";

type AppState = {
  journal: JournalEntry[];
  events: CalendarEvent[];
  mood: MoodEntry[];
  skills: Record<string, boolean>;
  notes: Record<string, string>;
};

const STORAGE = "journalieProTsV1";

const initialState: AppState = {
  journal: [],
  events: [],
  mood: [],
  skills: {},
  notes: {},
};

const mobileThemes: PageId[] = [
  "home",
  "personal",
  "therapy",
  "finance",
  "tools",
];

function load(): AppState {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE) ?? "null",
    ) as Partial<AppState> | null;

    return {
      ...initialState,
      ...(saved ?? {}),
      journal: saved?.journal ?? [],
      events: saved?.events ?? [],
      mood: saved?.mood ?? [],
      skills: saved?.skills ?? {},
      notes: saved?.notes ?? {},
    };
  } catch {
    return initialState;
  }
}

export default function App() {
  const [page, setPage] = useState<PageId>("home");
  const [state, setState] = useState<AppState>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(state));
  }, [state]);

  function saveNote(key: string, value: string) {
    setState((current) => ({
      ...current,
      notes: {
        ...current.notes,
        [key]: value,
      },
    }));
  }

  function addCalendarEvent(event: CalendarEvent) {
    setState((current) => ({
      ...current,
      events: [...current.events, event],
    }));
  }

  return (
    <div
      data-theme="journalie"
      className="min-h-screen bg-base-200 lg:grid lg:grid-cols-[288px_1fr]"
    >
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar page={page} setPage={setPage} />
      </div>

      <div className="min-w-0">
        {/* Mobile navigation */}
        <header className="navbar sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur lg:hidden">
          <div className="dropdown">
            <button type="button" tabIndex={0} className="btn btn-ghost">
              ☰
            </button>

            <ul
              tabIndex={0}
              className="menu dropdown-content z-50 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl"
            >
              {mobileThemes.map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => setPage(id)}>
                    {id[0].toUpperCase() + id.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="font-bold">Journalie</div>
        </header>

        {/* =================================================
            HOME
        ================================================= */}

        {page === "home" && <Dashboard setPage={setPage} />}

        {/* =================================================
            PERSONAL THEME
        ================================================= */}

        {page === "personal" && (
          <ThemePage
            eyebrow="Personal"
            title="Your space"
            description="Write, plan and keep track of your everyday life."
          >
            <ThemeCard
              title="Journal"
              description="Write and save personal reflections."
              icon={BookOpen}
              onClick={() => setPage("journal")}
            />

            <ThemeCard
              title="Planner"
              description="Daily planning, tasks and notes."
              icon={NotebookTabs}
              onClick={() => setPage("planner")}
            />

            <ThemeCard
              title="Calendar"
              description="Keep appointments, activities and important dates together."
              icon={CalendarDays}
              onClick={() => setPage("calendar")}
            />

            <ThemeCard
              title="Mood"
              description="Track how you are feeling over time."
              icon={BarChart3}
              onClick={() => setPage("mood")}
            />

            <ThemeCard
              title="Daily Skills"
              description="Keep track of your everyday practices."
              icon={ListChecks}
              onClick={() => setPage("skills")}
            />

            <ThemeCard
              title="Workout Plan"
              description="Your 8-week strength, cardio and lower-body program."
              icon={Dumbbell}
              onClick={() => setPage("workout")}
            />
          </ThemePage>
        )}

        {/* =================================================
            THERAPY THEME
        ================================================= */}

        {page === "therapy" && (
          <ThemePage
            eyebrow="Therapy"
            title="Therapy workspace"
            description="Choose a therapy approach or exercise library."
          >
            <ThemeCard
              title="OCD"
              description="ERP, obsessions, compulsions and uncertainty."
              icon={CircleDot}
              onClick={() => setPage("ocd")}
            />

            <ThemeCard
              title="ACT"
              description="Acceptance, values and cognitive defusion."
              icon={Compass}
              onClick={() => setPage("act")}
            />

            <ThemeCard
              title="CBT"
              description="Thought records, beliefs and behavioural experiments."
              icon={Brain}
              onClick={() => setPage("cbt")}
            />

            <ThemeCard
              title="DBT"
              description="Emotion regulation and distress tolerance."
              icon={Waves}
              onClick={() => setPage("dbt")}
            />

            <ThemeCard
              title="IFS"
              description="Explore parts, protectors and self-led reflection."
              icon={Flower2}
              onClick={() => setPage("ifs")}
            />

            <ThemeCard
              title="Somatic"
              description="Body awareness and nervous-system practices."
              icon={Activity}
              onClick={() => setPage("somatic")}
            />
          </ThemePage>
        )}

        {/* =================================================
            FINANCE THEME
        ================================================= */}

        {page === "finance" && (
          <ThemePage
            eyebrow="Finance"
            title="Money"
            description="Plan your spending, savings and financial goals."
          >
            <ThemeCard
              title="Budget"
              description="Track income, expenses and savings."
              icon={WalletCards}
              onClick={() => setPage("budget")}
            />
          </ThemePage>
        )}

        {/* =================================================
            TOOLS THEME
        ================================================= */}

        {page === "tools" && (
          <ThemePage
            eyebrow="Tools"
            title="Create"
            description="Build your own Journalie resources."
          >
            <ThemeCard
              title="Worksheet Builder"
              description="Create your own guided worksheet."
              icon={ListPlus}
              onClick={() => setPage("builder")}
            />
          </ThemePage>
        )}

        {/* =================================================
            PERSONAL PAGES
        ================================================= */}

        {page === "journal" && (
          <Journal
            entries={state.journal}
            onAdd={(entry) =>
              setState((current) => ({
                ...current,
                journal: [entry, ...current.journal],
              }))
            }
            onDelete={(id) =>
              setState((current) => ({
                ...current,
                journal: current.journal.filter((entry) => entry.id !== id),
              }))
            }
          />
        )}

        {page === "planner" && <Planner />}

        {page === "workout" && <WorkoutPlan />}

        {page === "calendar" && (
          <Calendar
            events={state.events}
            onAdd={(event) =>
              setState((current) => ({
                ...current,
                events: [...current.events, event],
              }))
            }
            onDelete={(id) =>
              setState((current) => ({
                ...current,
                events: current.events.filter((event) => event.id !== id),
              }))
            }
          />
        )}

        {page === "mood" && (
          <Mood
            entries={state.mood}
            onAdd={(entry) =>
              setState((current) => ({
                ...current,
                mood: [entry, ...current.mood],
              }))
            }
          />
        )}

        {page === "skills" && (
          <Skills
            checks={state.skills}
            onToggle={(key) =>
              setState((current) => ({
                ...current,
                skills: {
                  ...current.skills,
                  [key]: !current.skills[key],
                },
              }))
            }
          />
        )}

        {/* =================================================
            FINANCE PAGE
        ================================================= */}

        {page === "budget" && <BudgetPage />}

        {/* =================================================
            THERAPY PAGES
        ================================================= */}

        {page === "ocd" && (
          <OCD
            notes={state.notes}
            onChange={saveNote}
            onAddCalendarEvent={addCalendarEvent}
          />
        )}

        {page === "act" && (
          <ACT
            notes={state.notes}
            onChange={saveNote}
            onAddCalendarEvent={addCalendarEvent}
          />
        )}

        {page === "cbt" && (
          <CBT
            notes={state.notes}
            onChange={saveNote}
            onAddCalendarEvent={addCalendarEvent}
          />
        )}

        {page === "dbt" && (
          <DBT
            notes={state.notes}
            onChange={saveNote}
            onAddCalendarEvent={addCalendarEvent}
          />
        )}

        {page === "ifs" && (
          <IFS
            notes={state.notes}
            onChange={saveNote}
            onAddCalendarEvent={addCalendarEvent}
          />
        )}

        {page === "somatic" && (
          <Somatic
            notes={state.notes}
            onChange={saveNote}
            onAddCalendarEvent={addCalendarEvent}
          />
        )}

        {/* =================================================
            TOOL PAGE
        ================================================= */}

        {page === "builder" && <WorksheetBuilder />}
      </div>
    </div>
  );
}

/* =========================================================
   THEME PAGE
========================================================= */

type ThemePageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

function ThemePage({ eyebrow, title, description, children }: ThemePageProps) {
  return (
    <main className="mx-auto max-w-7xl p-6 md:p-10">
      <header className="mb-9">
        <p className="therapy-eyebrow">{eyebrow}</p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight">{title}</h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 opacity-60">
          {description}
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
    </main>
  );
}

/* =========================================================
   THEME CARD
========================================================= */

type ThemeCardProps = {
  title: string;
  description: string;

  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
  }>;

  onClick: () => void;
};

function ThemeCard({
  title,
  description,
  icon: Icon,
  onClick,
}: ThemeCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group
        relative
        overflow-hidden
        rounded-[1.6rem]
        border
        border-base-300
        bg-base-100
        p-5
        text-left
        shadow-sm
        transition
        duration-200
        hover:-translate-y-1
        hover:border-primary/30
        hover:shadow-lg
      "
    >
      <div className="absolute -right-10 -top-10 size-28 rounded-full bg-primary/5 transition group-hover:scale-110" />

      <div className="relative">
        <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-content">
          <Icon size={21} strokeWidth={1.8} />
        </div>

        <h2 className="mt-5 text-lg font-semibold">{title}</h2>

        <p className="mt-2 text-sm leading-6 opacity-55">{description}</p>
      </div>
    </button>
  );
}
