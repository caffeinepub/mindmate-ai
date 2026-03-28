import { Bell, Globe, Moon, RefreshCw, Volume2 } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(
    navigator.language.split("-")[0] || "en",
  );

  const languages = [
    { code: "en", name: "English" },
    { code: "ta", name: "Tamil" },
    { code: "hi", name: "Hindi" },
    { code: "fr", name: "French" },
    { code: "de", name: "German" },
    { code: "es", name: "Spanish" },
    { code: "ja", name: "Japanese" },
    { code: "zh", name: "Chinese" },
    { code: "ar", name: "Arabic" },
    { code: "pt", name: "Portuguese" },
  ];

  const ToggleSwitch = ({
    enabled,
    onChange,
  }: { enabled: boolean; onChange: () => void }) => (
    <button
      type="button"
      onClick={onChange}
      className={`w-11 h-6 rounded-full transition-colors relative ${
        enabled ? "bg-indigo-500" : "bg-slate-200"
      }`}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${
          enabled ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );

  return (
    <div className="px-8 py-8 max-w-2xl mx-auto">
      <h1 className="text-lg font-semibold text-slate-800 mb-1">Settings</h1>
      <p className="text-sm text-slate-500 mb-8">
        Customize your MindMate AI experience.
      </p>

      <div className="space-y-4">
        {/* Voice */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            Voice & Audio
          </h2>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                <Volume2 size={16} className="text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">
                  Voice Responses
                </p>
                <p className="text-xs text-slate-400">
                  AI reads responses aloud using text-to-speech
                </p>
              </div>
            </div>
            <ToggleSwitch
              enabled={voiceEnabled}
              onChange={() => setVoiceEnabled((v) => !v)}
            />
          </div>
        </div>

        {/* Language */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            Language
          </h2>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                <Globe size={16} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">
                  Preferred Language
                </p>
                <p className="text-xs text-slate-400">
                  Language for AI responses (auto-detected from browser)
                </p>
              </div>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="text-sm bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-300"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            Appearance
          </h2>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                <Moon size={16} className="text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Dark Mode</p>
                <p className="text-xs text-slate-400">
                  Easier on the eyes in low-light environments
                </p>
              </div>
            </div>
            <ToggleSwitch
              enabled={darkMode}
              onChange={() => setDarkMode((v) => !v)}
            />
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            Notifications
          </h2>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-yellow-50 rounded-lg flex items-center justify-center">
                <Bell size={16} className="text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">
                  Daily Reminders
                </p>
                <p className="text-xs text-slate-400">
                  Remind me to complete my daily challenges
                </p>
              </div>
            </div>
            <ToggleSwitch
              enabled={notifications}
              onChange={() => setNotifications((v) => !v)}
            />
          </div>
        </div>

        {/* Reset */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            Data
          </h2>
          <button
            type="button"
            className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition-colors"
          >
            <RefreshCw size={16} />
            Reset daily progress
          </button>
        </div>
      </div>
    </div>
  );
}
