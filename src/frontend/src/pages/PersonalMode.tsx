import ChatInterface from "../components/chat/ChatInterface";
import type { MindMateBackend } from "../types/backend";

interface Props {
  backend: MindMateBackend;
}

export default function PersonalMode({ backend }: Props) {
  return (
    <div className="flex flex-col h-screen">
      <div className="px-8 py-5 border-b border-slate-200 bg-white/50">
        <h1 className="text-lg font-semibold text-slate-800">Personal Mode</h1>
        <p className="text-sm text-slate-500">
          Your empathetic AI companion — here to listen, understand, and support
          you.
        </p>
      </div>
      <div className="flex-1 overflow-hidden bg-[#F8FAFC]">
        <ChatInterface backend={backend} mode="personal" />
      </div>
    </div>
  );
}
