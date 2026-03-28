import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Circle,
  Flame,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import type {
  Affirmation,
  Challenge,
  MindMateBackend,
  UserProgress,
} from "../types/backend";

interface Props {
  backend: MindMateBackend;
}

export default function ConfidenceTracker({ backend }: Props) {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [affirmations, setAffirmations] = useState<Affirmation[]>([]);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [affIdx, setAffIdx] = useState(0);
  const [loading, setLoading] = useState(false);

  const userId = "user1";

  useEffect(() => {
    Promise.all([
      backend.getChallenges(),
      backend.getAffirmations(),
      backend.getUserProgress(userId),
    ])
      .then(([ch, af, pr]) => {
        setChallenges(ch);
        setAffirmations(af);
        setProgress(pr);
      })
      .catch(() => {});
  }, [backend]);

  const isDone = (id: bigint) =>
    progress?.completedChallengeIds.some((cid) => cid === id) ?? false;

  const toggle = async (id: bigint) => {
    if (loading) return;
    setLoading(true);
    try {
      const updated = await backend.markChallengeComplete(userId, id);
      setProgress(updated);
    } finally {
      setLoading(false);
    }
  };

  const streak = progress ? Number(progress.streak) : 0;
  const total = progress ? Number(progress.totalCompletions) : 0;
  const doneCount = progress?.completedChallengeIds.length ?? 0;
  const pct =
    challenges.length > 0
      ? Math.round((doneCount / challenges.length) * 100)
      : 0;

  return (
    <div className="px-8 py-8 max-w-3xl mx-auto">
      <h1 className="text-lg font-semibold text-slate-800 mb-1">
        Confidence Tracker
      </h1>
      <p className="text-sm text-slate-500 mb-6">
        Build momentum one small step at a time.
      </p>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-100 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Flame size={18} className="text-orange-500" />
            <span className="text-xs text-slate-500">Streak</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{streak}</p>
          <p className="text-xs text-orange-600 mt-1">days in a row 🔥</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-teal-50 border border-green-100 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={18} className="text-green-500" />
            <span className="text-xs text-slate-500">Today</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">
            {doneCount}/{challenges.length}
          </p>
          <p className="text-xs text-green-600 mt-1">challenges done</p>
        </div>
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Star size={18} className="text-indigo-500" />
            <span className="text-xs text-slate-500">All Time</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{total}</p>
          <p className="text-xs text-indigo-600 mt-1">total wins</p>
        </div>
      </div>

      {/* Affirmation */}
      {affirmations.length > 0 && (
        <div className="bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 rounded-2xl p-6 mb-8 text-white shadow-lg">
          <p className="text-xs uppercase tracking-widest text-white/70 mb-3">
            Daily Affirmation
          </p>
          <p className="text-lg font-medium leading-relaxed">
            “{affirmations[affIdx % affirmations.length].text}”
          </p>
          <div className="flex items-center justify-between mt-4">
            <button
              type="button"
              onClick={() => setAffIdx((i) => Math.max(0, i - 1))}
              className="p-1.5 bg-white/20 rounded-full hover:bg-white/30"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-xs text-white/60">
              {(affIdx % affirmations.length) + 1} of {affirmations.length}
            </span>
            <button
              type="button"
              onClick={() => setAffIdx((i) => i + 1)}
              className="p-1.5 bg-white/20 rounded-full hover:bg-white/30"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-slate-700">
            Today's Progress
          </span>
          <span className="text-sm font-bold text-indigo-600">{pct}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        {pct === 100 && (
          <p className="text-center text-sm text-green-600 font-medium mt-3">
            🎉 Amazing! You completed all challenges today!
          </p>
        )}
      </div>

      {/* Challenges */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">
          Daily Micro-Challenges
        </h2>
        <div className="space-y-3">
          {challenges.map((ch) => {
            const done = isDone(ch.id);
            return (
              <button
                type="button"
                key={String(ch.id)}
                onClick={() => toggle(ch.id)}
                disabled={done || loading}
                className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all ${
                  done
                    ? "bg-green-50 border border-green-200 opacity-75"
                    : "bg-slate-50 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50"
                }`}
              >
                {done ? (
                  <CheckCircle
                    size={20}
                    className="text-green-500 flex-shrink-0"
                  />
                ) : (
                  <Circle size={20} className="text-slate-300 flex-shrink-0" />
                )}
                <div className="flex-1">
                  <p
                    className={`text-sm font-medium ${
                      done ? "text-green-700 line-through" : "text-slate-700"
                    }`}
                  >
                    {ch.text}
                  </p>
                  <span className="text-[11px] text-slate-400 capitalize">
                    {ch.category}
                  </span>
                </div>
                {done && <span className="text-green-600 text-xs">Done!</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
