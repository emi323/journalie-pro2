import React, { useState } from "react";
import Header from "../components/Header";

export type MoodEntry = {
  id: string;
  mood: number;
  anxiety: number;
  energy: number;
  createdAt: string;
};

type Props = {
  entries: MoodEntry[];
  onAdd: (entry: MoodEntry) => void;
};

function Slider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="card border border-base-300 bg-base-100">
      <div className="card-body">
        <div className="flex justify-between">
          <span className="font-semibold">{label}</span>
          <span className="badge badge-neutral">{value}/10</span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          className="range range-primary"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </div>
    </div>
  );
}

export default function Mood({ entries, onAdd }: Props) {
  const [mood, setMood] = useState(5);
  const [anxiety, setAnxiety] = useState(5);
  const [energy, setEnergy] = useState(5);

  return (
    <main className="mx-auto max-w-5xl p-6 md:p-8">
      <Header title="Mood check-in" subtitle="Numbers are snapshots, not grades." />

      <div className="grid gap-4 md:grid-cols-3">
        <Slider label="Mood" value={mood} onChange={setMood} />
        <Slider label="Anxiety" value={anxiety} onChange={setAnxiety} />
        <Slider label="Energy" value={energy} onChange={setEnergy} />
      </div>

      <button
        className="btn btn-primary mt-4"
        onClick={() =>
          onAdd({
            id: crypto.randomUUID(),
            mood,
            anxiety,
            energy,
            createdAt: new Date().toISOString(),
          })
        }
      >
        Save check-in
      </button>

      <div className="mt-6 space-y-3">
        {entries.slice(0, 7).map((entry) => (
          <div key={entry.id} className="card border border-base-300 bg-base-100">
            <div className="card-body py-4">
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-success badge-outline">Mood {entry.mood}/10</span>
                <span className="badge badge-warning badge-outline">Anxiety {entry.anxiety}/10</span>
                <span className="badge badge-info badge-outline">Energy {entry.energy}/10</span>
              </div>
              <div className="text-xs opacity-45">
                {new Date(entry.createdAt).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
