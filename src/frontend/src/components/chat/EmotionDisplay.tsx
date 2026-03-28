import { useState } from "react";
import type { EmotionResult } from "../../types/backend";

const EMOTION_CONFIG: Record<
  string,
  { emoji: string; color: string; bg: string; bar: string }
> = {
  stress: {
    emoji: "😰",
    color: "text-orange-600",
    bg: "bg-orange-50 border-orange-200",
    bar: "bg-orange-400",
  },
  anxiety: {
    emoji: "😟",
    color: "text-yellow-700",
    bg: "bg-yellow-50 border-yellow-200",
    bar: "bg-yellow-400",
  },
  sadness: {
    emoji: "😢",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-200",
    bar: "bg-blue-400",
  },
  confusion: {
    emoji: "😕",
    color: "text-purple-600",
    bg: "bg-purple-50 border-purple-200",
    bar: "bg-purple-400",
  },
  joy: {
    emoji: "😊",
    color: "text-green-600",
    bg: "bg-green-50 border-green-200",
    bar: "bg-green-400",
  },
  confidence: {
    emoji: "💪",
    color: "text-indigo-600",
    bg: "bg-indigo-50 border-indigo-200",
    bar: "bg-indigo-400",
  },
  calm: {
    emoji: "🌿",
    color: "text-teal-600",
    bg: "bg-teal-50 border-teal-200",
    bar: "bg-teal-400",
  },
};

interface Props {
  result: EmotionResult;
}

export default function EmotionDisplay({ result }: Props) {
  const [expanded, setExpanded] = useState(false);
  const cfg = EMOTION_CONFIG[result.emotion] ?? EMOTION_CONFIG.calm;
  const intensity = Number(result.intensity);

  return (
    <div className={`rounded-xl border p-3 mb-3 ${cfg.bg}`}>
      <button
        type="button"
        className="w-full flex items-center gap-2 text-left"
        onClick={() => setExpanded((e) => !e)}
      >
        <span className="text-lg">{cfg.emoji}</span>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className={`text-xs font-semibold capitalize ${cfg.color}`}>
              {result.emotion}
            </span>
            <span className={`text-xs ${cfg.color}`}>{intensity}%</span>
          </div>
          <div className="w-full bg-white/60 rounded-full h-1.5">
            <div
              className={`${cfg.bar} h-1.5 rounded-full transition-all`}
              style={{ width: `${intensity}%` }}
            />
          </div>
        </div>
        <span className={`text-xs ${cfg.color} ml-1`}>
          {expanded ? "▲" : "▼"}
        </span>
      </button>

      {expanded && (
        <div className="mt-2.5 space-y-1.5">
          <p
            className={`text-[11px] font-medium ${cfg.color} uppercase tracking-wide`}
          >
            Relief Actions
          </p>
          {result.suggestions.map((s) => (
            <div
              key={s}
              className="flex items-start gap-2 bg-white/50 rounded-lg px-2.5 py-1.5"
            >
              <span className="text-xs mt-0.5">✦</span>
              <p className="text-xs text-slate-700">{s}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
