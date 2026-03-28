import {
  Briefcase,
  CheckCircle,
  Flame,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { Section } from "../App";
import type { MindMateBackend, UserProgress } from "../types/backend";

interface Props {
  backend: MindMateBackend;
  setSection: (s: Section) => void;
}

export default function Dashboard({ backend, setSection }: Props) {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    backend
      .getUserProgress("user1")
      .then(setProgress)
      .catch(() => {});
  }, [backend]);

  const streak = progress ? Number(progress.streak) : 0;
  const total = progress ? Number(progress.totalCompletions) : 0;
  const completed = progress ? progress.completedChallengeIds.length : 0;

  const quickCards = [
    {
      id: "personal" as Section,
      title: "Personal Mode",
      desc: "Empathetic AI for emotional support",
      icon: <MessageCircleHeart size={22} />,
      gradient: "from-indigo-100 to-purple-100",
      iconColor: "text-indigo-600",
    },
    {
      id: "business" as Section,
      title: "Business Mode",
      desc: "Smart customer agent",
      icon: <Briefcase size={22} />,
      gradient: "from-blue-100 to-cyan-100",
      iconColor: "text-blue-600",
    },
    {
      id: "confidence" as Section,
      title: "Confidence Tracker",
      desc: "Affirmations & challenges",
      icon: <Trophy size={22} />,
      gradient: "from-green-100 to-teal-100",
      iconColor: "text-green-600",
    },
    {
      id: "admin" as Section,
      title: "Admin Panel",
      desc: "Manage content & settings",
      icon: <ShieldCheck size={22} />,
      gradient: "from-pink-100 to-rose-100",
      iconColor: "text-pink-600",
    },
  ];

  return (
    <div className="px-8 py-8 max-w-5xl mx-auto">
      {/* Topbar */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-semibold text-slate-800">Dashboard</h1>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">U</span>
          </div>
          <span className="text-sm text-slate-700 font-medium">My Space</span>
        </div>
      </div>

      {/* Greeting */}
      <h2 className="text-3xl font-bold text-slate-800 mb-2">Welcome back!</h2>
      <p className="text-slate-500 text-sm mb-6">How are you feeling today?</p>

      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-6 mb-8 text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Sparkles size={20} />
          </div>
          <div>
            <p className="font-bold text-lg">Not Just AI. A Companion.</p>
            <p className="text-white/80 text-sm">
              Your MindMate Hub: Balanced Wellness &amp; Smart Support.
            </p>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Flame size={18} className="text-orange-500" />
            <span className="text-xs text-slate-500 font-medium">
              Day Streak
            </span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{streak}</p>
          <p className="text-xs text-green-600 mt-1 font-medium">Keep it up!</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={18} className="text-green-500" />
            <span className="text-xs text-slate-500 font-medium">
              Done Today
            </span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{completed}</p>
          <p className="text-xs text-slate-400 mt-1">challenges</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Star size={18} className="text-yellow-500" />
            <span className="text-xs text-slate-500 font-medium">
              Total Wins
            </span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{total}</p>
          <p className="text-xs text-slate-400 mt-1">completions</p>
        </div>
      </div>

      {/* Quick Access */}
      <h3 className="text-base font-semibold text-slate-700 mb-4">
        Quick Access
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {quickCards.map((card) => (
          <button
            type="button"
            key={card.id}
            onClick={() => setSection(card.id)}
            className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-5 text-left shadow-sm hover:shadow-md transition-all hover:scale-[1.01] border border-white`}
          >
            <div className={`${card.iconColor} mb-3`}>{card.icon}</div>
            <p className="font-semibold text-slate-800 text-sm">{card.title}</p>
            <p className="text-xs text-slate-500 mt-0.5">{card.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
