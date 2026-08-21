import React from "react";
import { Sparkles } from "lucide-react";

type Props = {
  title: string;
  subtitle?: string;
};

export default function Header({ title, subtitle }: Props) {
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] opacity-50">
        <Sparkles size={14} />
        Journalie
      </div>
      <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-base-content/60">{subtitle}</p>}
    </div>
  );
}
