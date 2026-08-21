import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import Header from "../components/Header";

export type CalendarEvent = {
  id: string;
  date: string;
  title: string;
};

type Props = {
  events: CalendarEvent[];
  onAdd: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
};

function keyOf(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

export default function Calendar({ events, onAdd, onDelete }: Props) {
  const [cursor, setCursor] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(() => keyOf(new Date()));
  const [title, setTitle] = useState("");

  const cells = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const first = new Date(year, month, 1).getDay();
    const last = new Date(year, month + 1, 0).getDate();

    const arr: Array<Date | null> = Array(first).fill(null);
    for (let day = 1; day <= last; day += 1) arr.push(new Date(year, month, day));
    while (arr.length % 7) arr.push(null);

    return arr;
  }, [cursor]);

  const selectedEvents = events.filter((event) => event.date === selectedDate);

  return (
    <main className="mx-auto max-w-6xl p-6 md:p-8">
      <Header
        title="Therapy calendar"
        subtitle="Plan appointments, exposures, study, recovery, and reflection."
      />

      <div className="grid gap-6 xl:grid-cols-[1.4fr_.8fr]">
        <div className="card border border-base-300 bg-base-100">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <button
                className="btn btn-ghost btn-square"
                onClick={() =>
                  setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))
                }
              >
                <ChevronLeft />
              </button>
              <h2 className="text-xl font-bold">
                {cursor.toLocaleDateString(undefined, { month: "long", year: "numeric" })}
              </h2>
              <button
                className="btn btn-ghost btn-square"
                onClick={() =>
                  setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))
                }
              >
                <ChevronRight />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs font-semibold opacity-50">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {cells.map((day, index) =>
                day ? (
                  <button
                    key={keyOf(day)}
                    onClick={() => setSelectedDate(keyOf(day))}
                    className={`aspect-square rounded-xl border ${
                      selectedDate === keyOf(day)
                        ? "border-primary bg-primary text-primary-content"
                        : "border-base-300"
                    }`}
                  >
                    {day.getDate()}
                  </button>
                ) : (
                  <div key={index} />
                ),
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card border border-base-300 bg-base-100">
            <div className="card-body">
              <h2 className="card-title">Add event</h2>
              <input
                className="input input-bordered w-full"
                placeholder="Psychology appointment..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (!title.trim()) return;
                  onAdd({
                    id: crypto.randomUUID(),
                    date: selectedDate,
                    title: title.trim(),
                  });
                  setTitle("");
                }}
              >
                <Plus size={18} />
                Add
              </button>
            </div>
          </div>

          <div className="card border border-base-300 bg-base-100">
            <div className="card-body">
              <h2 className="card-title">On this day</h2>
              {selectedEvents.length === 0 ? (
                <p className="opacity-50">Nothing planned.</p>
              ) : (
                selectedEvents.map((event) => (
                  <div key={event.id} className="flex items-center gap-2 rounded-xl bg-base-200 p-3">
                    <span className="flex-1">{event.title}</span>
                    <button
                      className="btn btn-ghost btn-square btn-sm"
                      onClick={() => onDelete(event.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
