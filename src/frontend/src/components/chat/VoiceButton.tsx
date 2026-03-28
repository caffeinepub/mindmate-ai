import { Mic, MicOff } from "lucide-react";
import { useRef, useState } from "react";

interface Props {
  onTranscript: (text: string) => void;
  disabled?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySpeechRecognition = any;

export default function VoiceButton({ onTranscript, disabled }: Props) {
  const [isListening, setIsListening] = useState(false);
  const recRef = useRef<AnySpeechRecognition>(null);

  // biome-ignore lint/suspicious/noExplicitAny: Web Speech API lacks full TS types
  const SR: AnySpeechRecognition =
    // biome-ignore lint/suspicious/noExplicitAny: accessing vendor prefix
    (window as any).SpeechRecognition ||
    // biome-ignore lint/suspicious/noExplicitAny: accessing vendor prefix
    (window as any).webkitSpeechRecognition;

  if (!SR) {
    return (
      <button
        type="button"
        disabled
        className="p-2 rounded-full text-slate-300 cursor-not-allowed"
        title="Voice not supported"
      >
        <MicOff size={16} />
      </button>
    );
  }

  const toggle = () => {
    if (isListening) {
      recRef.current?.stop();
      setIsListening(false);
      return;
    }
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = navigator.language || "en-US";
    // biome-ignore lint/suspicious/noExplicitAny: SpeechRecognitionEvent type
    rec.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript as string;
      onTranscript(transcript);
    };
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);
    rec.start();
    recRef.current = rec;
    setIsListening(true);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={disabled}
      className={`p-2 rounded-full transition-all ${
        isListening
          ? "bg-red-500 text-white animate-pulse shadow-lg shadow-red-300"
          : "bg-slate-100 text-slate-500 hover:bg-indigo-100 hover:text-indigo-600"
      }`}
      title={isListening ? "Stop listening" : "Start voice input"}
    >
      <Mic size={16} />
    </button>
  );
}
