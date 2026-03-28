import {
  Briefcase,
  HelpCircle,
  LayoutDashboard,
  MessageCircleHeart,
  Settings,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import type { Section } from "../App";

interface NavItem {
  id: Section;
  label: string;
  subtitle?: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  {
    id: "personal",
    label: "Personal Mode",
    subtitle: "Empathetic AI Chat",
    icon: <MessageCircleHeart size={18} />,
  },
  {
    id: "business",
    label: "Business Mode",
    subtitle: "Customer Agent",
    icon: <Briefcase size={18} />,
  },
  { id: "confidence", label: "Confidence Tracker", icon: <Trophy size={18} /> },
  { id: "admin", label: "Admin Panel", icon: <ShieldCheck size={18} /> },
];

interface Props {
  currentSection: Section;
  setSection: (s: Section) => void;
}

export default function Sidebar({ currentSection, setSection }: Props) {
  return (
    <aside className="w-72 flex-shrink-0 flex flex-col h-screen bg-gradient-to-b from-[#0F172A] to-[#111827] text-white">
      {/* Brand */}
      <div className="px-5 py-6 flex items-center gap-3 border-b border-white/10">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
          <Sparkles size={18} className="text-white" />
        </div>
        <div>
          <p className="font-bold text-white text-base leading-tight">
            MindMate AI
          </p>
          <p className="text-[11px] text-slate-400">
            Not Just AI. A Companion.
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setSection(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
              currentSection === item.id
                ? "bg-[#1E293B] text-white shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span
              className={currentSection === item.id ? "text-indigo-400" : ""}
            >
              {item.icon}
            </span>
            <span className="flex-1">
              <span className="block text-sm font-medium">{item.label}</span>
              {item.subtitle && (
                <span className="block text-[11px] text-slate-500">
                  {item.subtitle}
                </span>
              )}
            </span>
            {currentSection === item.id && (
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
            )}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 border-t border-white/10 pt-3 space-y-1">
        <button
          type="button"
          onClick={() => setSection("settings")}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
            currentSection === "settings"
              ? "bg-[#1E293B] text-white"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Settings size={18} />
          <span className="text-sm font-medium">Settings</span>
        </button>
        <button
          type="button"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-slate-400 hover:text-white hover:bg-white/5 transition-all"
        >
          <HelpCircle size={18} />
          <span className="text-sm font-medium">Help</span>
        </button>
        <p className="text-[11px] text-slate-600 text-center mt-2">
          MindMate AI © 2025
        </p>
      </div>
    </aside>
  );
}
