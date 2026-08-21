import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  Plus,
  Trash2,
} from "lucide-react";

type PlannerTask = {
  id: number;
  time: string;
  text: string;
  done: boolean;
};

type PlannerDay = {
  tasks: PlannerTask[];
  notes: string;
};

type PlannerData = Record<string, PlannerDay>;

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function createDefaultDay(): PlannerDay {
  return {
    tasks: [],
    notes: "",
  };
}

export default function Planner() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [plannerData, setPlannerData] = useState<PlannerData>(() => {
    const today = dateKey(new Date());

    return {
      [today]: {
        tasks: [
          {
            id: 1,
            time: "09:00",
            text: "Morning review",
            done: true,
          },
          {
            id: 2,
            time: "10:30",
            text: "Deep work",
            done: false,
          },
          {
            id: 3,
            time: "12:30",
            text: "Lunch",
            done: false,
          },
          {
            id: 4,
            time: "14:00",
            text: "Study block",
            done: false,
          },
          {
            id: 5,
            time: "17:00",
            text: "Walk / reset",
            done: false,
          },
        ],
        notes: "",
      },
    };
  });

  const [newTime, setNewTime] = useState("");
  const [newTask, setNewTask] = useState("");

  const currentKey = dateKey(selectedDate);

  const currentDay = plannerData[currentKey] ?? createDefaultDay();

  const formattedDate = useMemo(() => {
    return selectedDate.toLocaleDateString("en-AU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, [selectedDate]);

  const weekday = useMemo(() => {
    return selectedDate.toLocaleDateString("en-AU", {
      weekday: "long",
    });
  }, [selectedDate]);

  function updateCurrentDay(updater: (day: PlannerDay) => PlannerDay) {
    setPlannerData((current) => {
      const existing = current[currentKey] ?? createDefaultDay();

      return {
        ...current,
        [currentKey]: updater(existing),
      };
    });
  }

  function changeDay(amount: number) {
    setSelectedDate((current) => {
      const next = new Date(current);
      next.setDate(next.getDate() + amount);
      return next;
    });

    setNewTime("");
    setNewTask("");
  }

  function goToToday() {
    setSelectedDate(new Date());
    setNewTime("");
    setNewTask("");
  }

  function toggleTask(id: number) {
    updateCurrentDay((day) => ({
      ...day,
      tasks: day.tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              done: !task.done,
            }
          : task,
      ),
    }));
  }

  function deleteTask(id: number) {
    updateCurrentDay((day) => ({
      ...day,
      tasks: day.tasks.filter((task) => task.id !== id),
    }));
  }

  function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!newTask.trim()) return;

    const task: PlannerTask = {
      id: Date.now(),
      time: newTime || "--:--",
      text: newTask.trim(),
      done: false,
    };

    updateCurrentDay((day) => ({
      ...day,
      tasks: [...day.tasks, task],
    }));

    setNewTime("");
    setNewTask("");
  }

  function updateNotes(value: string) {
    updateCurrentDay((day) => ({
      ...day,
      notes: value,
    }));
  }

  return (
    <main className="planner-page">
      <div className="planner-shell">
        <div className="planner-cover">
          <div className="planner-book">
            <article className="planner-page-sheet">
              <header className="planner-header">
                <div>
                  <p className="planner-eyebrow">Daily planner</p>

                  <h1 className="planner-title">{weekday}</h1>

                  <p className="planner-date">{formattedDate}</p>

                  <p className="planner-subtitle">
                    Plan gently. Adjust as you go.
                  </p>
                </div>

                <div className="planner-date-controls">
                  <button
                    type="button"
                    className="planner-date-button"
                    onClick={() => changeDay(-1)}
                    aria-label="Previous day"
                  >
                    <ChevronLeft size={17} />
                  </button>

                  <button
                    type="button"
                    className="planner-today-button"
                    onClick={goToToday}
                  >
                    <CalendarDays size={15} />
                    Today
                  </button>

                  <button
                    type="button"
                    className="planner-date-button"
                    onClick={() => changeDay(1)}
                    aria-label="Next day"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </header>

              <section className="planner-section">
                <div className="planner-section-heading">
                  <span>Schedule</span>

                  <span>{currentDay.tasks.length} items</span>
                </div>

                <div className="planner-list">
                  {currentDay.tasks.length === 0 && (
                    <div className="planner-empty">Nothing planned yet.</div>
                  )}

                  {currentDay.tasks.map((task) => (
                    <div key={task.id} className="planner-row">
                      <button
                        type="button"
                        className={`planner-check ${
                          task.done ? "planner-check-done" : ""
                        }`}
                        onClick={() => toggleTask(task.id)}
                        aria-label={
                          task.done ? "Mark incomplete" : "Mark complete"
                        }
                      >
                        {task.done ? (
                          <Check size={14} strokeWidth={2.2} />
                        ) : (
                          <Circle size={17} strokeWidth={1.5} />
                        )}
                      </button>

                      <span className="planner-label">{task.time}</span>

                      <span
                        className={`planner-task ${
                          task.done ? "planner-task-done" : ""
                        }`}
                      >
                        {task.text}
                      </span>

                      <button
                        type="button"
                        className="planner-delete"
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete ${task.text}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <form className="planner-add-row" onSubmit={addTask}>
                <input
                  type="time"
                  value={newTime}
                  onChange={(event) => setNewTime(event.target.value)}
                  className="planner-time-input"
                />

                <input
                  type="text"
                  value={newTask}
                  onChange={(event) => setNewTask(event.target.value)}
                  className="planner-task-input"
                  placeholder="Add something to your day..."
                />

                <button type="submit" className="planner-add-button">
                  <Plus size={17} />
                  Add
                </button>
              </form>

              <section className="planner-notes-section">
                <div className="planner-section-heading">
                  <span>Notes</span>
                </div>

                <textarea
                  className="planner-note"
                  value={currentDay.notes}
                  onChange={(event) => updateNotes(event.target.value)}
                  placeholder="Write anything you want to remember..."
                />
              </section>

              <footer className="planner-footer">
                Small steps still count.
              </footer>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
}
