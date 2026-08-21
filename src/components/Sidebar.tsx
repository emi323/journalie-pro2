import React from "react";
import {
  Brain,
  Home,
  Leaf,
  UserRound,
  WalletCards,
  Wrench,
} from "lucide-react";

export type PageId =
  | "home"
  | "personal"
  | "therapy"
  | "finance"
  | "tools"
  | "journal"
  | "calendar"
  | "planner"
  | "mood"
  | "skills"
  | "ocd"
  | "act"
  | "cbt"
  | "dbt"
  | "ifs"
  | "somatic"
  | "budget"
  | "builder";

type Props = {
  page: PageId;
  setPage: (page: PageId) => void;
};

type SidebarTheme = {
  id: PageId;
  label: string;
  description: string;
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
  }>;
};

const themes: SidebarTheme[] = [
  {
    id: "home",
    label: "Home",
    description: "Your overview",
    icon: Home,
  },
  {
    id: "personal",
    label: "Personal",
    description: "Journal & planning",
    icon: UserRound,
  },
  {
    id: "therapy",
    label: "Therapy",
    description: "Exercises & skills",
    icon: Brain,
  },
  {
    id: "finance",
    label: "Finance",
    description: "Budget & goals",
    icon: WalletCards,
  },
  {
    id: "tools",
    label: "Tools",
    description: "Create resources",
    icon: Wrench,
  },
];

function getActiveTheme(page: PageId): PageId {
  if (
    page === "journal" ||
    page === "calendar" ||
    page === "planner" ||
    page === "mood" ||
    page === "skills"
  ) {
    return "personal";
  }

  if (
    page === "ocd" ||
    page === "act" ||
    page === "cbt" ||
    page === "dbt" ||
    page === "ifs" ||
    page === "somatic"
  ) {
    return "therapy";
  }

  if (page === "budget") {
    return "finance";
  }

  if (page === "builder") {
    return "tools";
  }

  return page;
}

export default function Sidebar({ page, setPage }: Props) {
  const activeTheme = getActiveTheme(page);

  return (
    <aside className="sticky top-0 flex h-screen w-72 flex-col border-r border-base-300 bg-base-100 p-4">
      <button
        type="button"
        onClick={() => setPage("home")}
        className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-base-200"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary">
          <Leaf size={22} strokeWidth={1.8} />
        </span>

        <span>
          <span className="block text-lg font-bold">Journalie</span>

          <span className="block text-xs opacity-45">personal workspace</span>
        </span>
      </button>

      <div className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.18em] opacity-35">
        Spaces
      </div>

      <nav className="flex flex-col gap-1.5">
        {themes.map(({ id, label, description, icon: Icon }) => {
          const active = activeTheme === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => setPage(id)}
              className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
                active ? "bg-primary/10" : "hover:bg-base-200"
              }`}
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-xl transition ${
                  active ? "bg-primary text-primary-content" : "bg-base-200"
                }`}
              >
                <Icon size={19} strokeWidth={1.8} />
              </span>

              <span className="min-w-0">
                <span className="block text-sm font-semibold">{label}</span>

                <span className="mt-0.5 block truncate text-xs opacity-45">
                  {description}
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-base-300 pt-4">
        <div className="rounded-2xl bg-base-200 p-4">
          <p className="text-xs font-semibold">Journalie</p>

          <p className="mt-1 text-xs leading-5 opacity-45">
            Plan, reflect, practise and keep the important parts of life
            together.
          </p>
        </div>
      </div>
    </aside>
  );
}
