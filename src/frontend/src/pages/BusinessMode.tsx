import { useEffect, useState } from "react";
import ChatInterface from "../components/chat/ChatInterface";
import type {
  BusinessConfig,
  FAQEntry,
  MindMateBackend,
} from "../types/backend";

interface Props {
  backend: MindMateBackend;
}

export default function BusinessMode({ backend }: Props) {
  const [config, setConfig] = useState<BusinessConfig | null>(null);
  const [faqs, setFaqs] = useState<FAQEntry[]>([]);

  useEffect(() => {
    backend
      .getBusinessConfig()
      .then((r) => setConfig(r[0] ?? null))
      .catch(() => {});
    backend
      .getFAQEntries()
      .then(setFaqs)
      .catch(() => {});
  }, [backend]);

  return (
    <div className="flex flex-col h-screen">
      <div className="px-8 py-5 border-b border-slate-200 bg-white/50">
        <h1 className="text-lg font-semibold text-slate-800">Business Mode</h1>
        <p className="text-sm text-slate-500">
          {config
            ? `${config.name} customer agent`
            : "Smart customer response agent"}
        </p>
      </div>
      <div className="flex-1 overflow-hidden bg-[#F8FAFC]">
        <ChatInterface
          backend={backend}
          mode="business"
          businessName={config?.name}
          businessPersona={config?.persona}
          faqSuggestions={faqs.map((f) => f.question)}
        />
      </div>
    </div>
  );
}
