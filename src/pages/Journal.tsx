import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Header from "../components/Header";

export type JournalEntry = {
  id: string;
  title: string;
  text: string;
  createdAt: string;
};

type Props = {
  entries: JournalEntry[];
  onAdd: (entry: JournalEntry) => void;
  onDelete: (id: string) => void;
};

export default function Journal({ entries, onAdd, onDelete }: Props) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  function add() {
    if (!text.trim()) return;

    onAdd({
      id: crypto.randomUUID(),
      title: title.trim() || "Untitled reflection",
      text: text.trim(),
      createdAt: new Date().toISOString(),
    });

    setTitle("");
    setText("");
  }

  return (
    <main className="mx-auto max-w-4xl p-6 md:p-8">
      <Header
        title="Journal"
        subtitle="A place to put the day down without needing to make it perfect."
      />

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">
          <input
            className="input input-bordered w-full"
            placeholder="Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <textarea
            className="textarea textarea-bordered min-h-44 w-full"
            placeholder="Write here..."
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <button className="btn btn-primary w-fit" onClick={add}>
            <Plus size={18} />
            Add entry
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {entries.map((entry) => (
          <article key={entry.id} className="card border border-base-300 bg-base-100">
            <div className="card-body">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="card-title">{entry.title}</h2>
                  <div className="text-xs opacity-45">
                    {new Date(entry.createdAt).toLocaleString()}
                  </div>
                </div>
                <button
                  className="btn btn-ghost btn-square btn-sm"
                  onClick={() => onDelete(entry.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <p className="whitespace-pre-wrap">{entry.text}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
