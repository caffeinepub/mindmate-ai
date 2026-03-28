import { Send, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { EmotionResult, MindMateBackend } from "../../types/backend";
import EmotionDisplay from "./EmotionDisplay";
import VoiceButton from "./VoiceButton";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  emotion?: EmotionResult;
}

interface Props {
  backend: MindMateBackend;
  mode: "personal" | "business";
  businessName?: string;
  businessPersona?: string;
  faqSuggestions?: string[];
}

function getLanguageName(code: string): string {
  const map: Record<string, string> = {
    en: "English",
    ta: "Tamil",
    hi: "Hindi",
    fr: "French",
    de: "German",
    es: "Spanish",
    ja: "Japanese",
    zh: "Chinese",
    ar: "Arabic",
    pt: "Portuguese",
    ru: "Russian",
    ko: "Korean",
  };
  const base = code.split("-")[0];
  return map[base] ?? "English";
}

const EMOTION_BADGE: Record<string, { label: string; cls: string }> = {
  stress: { label: "😰 Stressed", cls: "bg-orange-100 text-orange-700" },
  anxiety: { label: "😟 Anxious", cls: "bg-yellow-100 text-yellow-700" },
  sadness: { label: "😢 Low", cls: "bg-blue-100 text-blue-700" },
  confusion: { label: "😕 Confused", cls: "bg-purple-100 text-purple-700" },
  joy: { label: "😊 Joyful", cls: "bg-green-100 text-green-700" },
  confidence: { label: "💪 Confident", cls: "bg-indigo-100 text-indigo-700" },
  calm: { label: "🌿 Calm", cls: "bg-teal-100 text-teal-700" },
};

export default function ChatInterface({
  backend,
  mode,
  businessName,
  businessPersona,
  faqSuggestions,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [lastEmotion, setLastEmotion] = useState<string>("calm");
  const bottomRef = useRef<HTMLDivElement>(null);
  const lang = getLanguageName(navigator.language || "en");

  // biome-ignore lint/correctness/useExhaustiveDependencies: bottomRef is a stable ref
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const speak = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = navigator.language || "en-US";
    window.speechSynthesis.speak(utt);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const [reply, emotionResult] = await Promise.all([
        backend.sendAIMessage(
          text,
          mode,
          lang,
          businessName ?? "",
          businessPersona ?? "",
        ),
        mode === "personal"
          ? backend.detectEmotion(text)
          : Promise.resolve(null),
      ]);

      const userWithEmotion: Message = {
        ...userMsg,
        emotion: emotionResult ?? undefined,
      };
      if (emotionResult) {
        setLastEmotion(emotionResult.emotion);
        setMessages((prev) =>
          prev.map((m) => (m.id === userMsg.id ? userWithEmotion : m)),
        );
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: reply,
      };
      setMessages((prev) => [...prev, aiMsg]);
      speak(reply);
    } catch {
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: "I'm here for you. Could you try again?",
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const emotionBadge = EMOTION_BADGE[lastEmotion] ?? EMOTION_BADGE.calm;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white/60">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-700">
            {mode === "personal"
              ? "Empathetic AI Chat"
              : `${businessName ?? "Business"} Agent`}
          </span>
          <span className="text-[11px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
            Active
          </span>
          {mode === "personal" && (
            <span
              className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${emotionBadge.cls}`}
            >
              {emotionBadge.label}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
            {lang}
          </span>
          <button
            type="button"
            onClick={() => setVoiceEnabled((v) => !v)}
            className={`p-1.5 rounded-full transition-colors ${
              voiceEnabled
                ? "bg-indigo-100 text-indigo-600"
                : "bg-slate-100 text-slate-400"
            }`}
            title={
              voiceEnabled
                ? "Disable voice responses"
                : "Enable voice responses"
            }
          >
            {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">
              {mode === "personal" ? "💜" : "💼"}
            </div>
            <p className="text-slate-500 text-sm">
              {mode === "personal"
                ? "Hi! I'm MindMate. Tell me how you're feeling today."
                : `Welcome! I'm ${businessName ?? "your business"}'s AI agent. How can I help?`}
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id}>
            {msg.emotion && <EmotionDisplay result={msg.emotion} />}
            <div
              className={`flex items-end gap-2 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "ai" && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center flex-shrink-0 mb-1">
                  <span className="text-white text-[10px] font-bold">AI</span>
                </div>
              )}
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-indigo-500 text-white rounded-br-sm"
                    : "bg-white text-slate-700 shadow-sm rounded-bl-sm"
                }`}
              >
                {msg.content}
              </div>
              {msg.role === "user" && (
                <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 mb-1">
                  <span className="text-slate-600 text-[10px] font-bold">
                    You
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-end gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-[10px] font-bold">AI</span>
            </div>
            <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center">
                <span
                  className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <span
                  className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* FAQ suggestions */}
      {faqSuggestions && faqSuggestions.length > 0 && (
        <div className="px-4 py-2 flex gap-2 flex-wrap border-t border-slate-100">
          {faqSuggestions.slice(0, 3).map((q) => (
            <button
              type="button"
              key={q}
              onClick={() => sendMessage(q)}
              className="text-xs bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 px-3 py-1.5 rounded-full transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3 border-t border-slate-100 bg-white/60">
        <div className="flex items-center gap-2">
          <VoiceButton
            onTranscript={(t) => sendMessage(t)}
            disabled={loading}
          />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && !e.shiftKey && sendMessage(input)
            }
            placeholder="Type a message..."
            className="flex-1 bg-slate-100 rounded-full px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-300 transition"
          />
          <button
            type="button"
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
