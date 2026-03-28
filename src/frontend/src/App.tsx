import { useState } from "react";
import Sidebar from "./components/Sidebar";
import { useActor } from "./hooks/useActor";
import AdminPanel from "./pages/AdminPanel";
import BusinessMode from "./pages/BusinessMode";
import ConfidenceTracker from "./pages/ConfidenceTracker";
import Dashboard from "./pages/Dashboard";
import PersonalMode from "./pages/PersonalMode";
import Settings from "./pages/Settings";
import type { MindMateBackend } from "./types/backend";

export type Section =
  | "dashboard"
  | "personal"
  | "business"
  | "confidence"
  | "admin"
  | "settings";

function App() {
  const [section, setSection] = useState<Section>("dashboard");
  const { actor } = useActor();
  const backend = actor as unknown as MindMateBackend | null;

  const renderSection = () => {
    if (!backend) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-500 text-sm">
              Connecting to MindMate AI...
            </p>
          </div>
        </div>
      );
    }
    switch (section) {
      case "dashboard":
        return <Dashboard backend={backend} setSection={setSection} />;
      case "personal":
        return <PersonalMode backend={backend} />;
      case "business":
        return <BusinessMode backend={backend} />;
      case "confidence":
        return <ConfidenceTracker backend={backend} />;
      case "admin":
        return <AdminPanel backend={backend} />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard backend={backend} setSection={setSection} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#EEF3F8]">
      <Sidebar currentSection={section} setSection={setSection} />
      <main className="flex-1 overflow-y-auto">{renderSection()}</main>
    </div>
  );
}

export default App;
