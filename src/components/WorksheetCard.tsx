import React from "react";

type Props = {
  number: number;
  prompt: string;
  value: string;
  onChange: (value: string) => void;
};

export default function WorksheetCard({ number, prompt, value, onChange }: Props) {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">
        <div className="flex items-center gap-3">
          <span className="badge badge-primary badge-outline">{number}</span>
          <h3 className="font-semibold">{prompt}</h3>
        </div>
        <textarea
          className="textarea textarea-bordered mt-2 min-h-28 w-full"
          placeholder="Write here..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
}
