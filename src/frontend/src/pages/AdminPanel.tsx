import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import type {
  Affirmation,
  BusinessConfig,
  Challenge,
  FAQEntry,
  MindMateBackend,
} from "../types/backend";

type Tab = "challenges" | "affirmations" | "business" | "faq";

interface Props {
  backend: MindMateBackend;
}

export default function AdminPanel({ backend }: Props) {
  const [tab, setTab] = useState<Tab>("challenges");

  const tabs: { id: Tab; label: string }[] = [
    { id: "challenges", label: "Challenges" },
    { id: "affirmations", label: "Affirmations" },
    { id: "business", label: "Business Config" },
    { id: "faq", label: "FAQ Entries" },
  ];

  return (
    <div className="px-8 py-8 max-w-4xl mx-auto">
      <h1 className="text-lg font-semibold text-slate-800 mb-1">Admin Panel</h1>
      <p className="text-sm text-slate-500 mb-6">
        Manage content, business settings, and agent configuration.
      </p>

      <div className="flex gap-2 mb-6 bg-white rounded-xl p-1 shadow-sm w-fit">
        {tabs.map((t) => (
          <button
            type="button"
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t.id
                ? "bg-indigo-500 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "challenges" && <ChallengesTab backend={backend} />}
      {tab === "affirmations" && <AffirmationsTab backend={backend} />}
      {tab === "business" && <BusinessTab backend={backend} />}
      {tab === "faq" && <FAQTab backend={backend} />}
    </div>
  );
}

function ChallengesTab({ backend }: { backend: MindMateBackend }) {
  const [items, setItems] = useState<Challenge[]>([]);
  const [editId, setEditId] = useState<bigint | null>(null);
  const [editText, setEditText] = useState("");
  const [editCat, setEditCat] = useState("");
  const [newText, setNewText] = useState("");
  const [newCat, setNewCat] = useState("wellness");

  useEffect(() => {
    backend
      .getChallenges()
      .then(setItems)
      .catch(() => {});
  }, [backend]);

  const add = async () => {
    if (!newText.trim()) return;
    const c = await backend.addChallenge(newText.trim(), newCat);
    setItems((prev) => [...prev, c]);
    setNewText("");
  };

  const remove = async (id: bigint) => {
    await backend.removeChallenge(id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const save = async () => {
    if (!editId) return;
    await backend.updateChallenge(editId, editText, editCat);
    setItems((prev) =>
      prev.map((i) =>
        i.id === editId ? { ...i, text: editText, category: editCat } : i,
      ),
    );
    setEditId(null);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">
        Micro-Challenges
      </h2>
      <div className="space-y-2 mb-6">
        {items.map((item) => (
          <div
            key={String(item.id)}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
          >
            {editId === item.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 text-sm bg-white border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-300"
                />
                <input
                  value={editCat}
                  onChange={(e) => setEditCat(e.target.value)}
                  className="w-28 text-sm bg-white border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-300"
                />
                <button
                  type="button"
                  onClick={save}
                  className="p-1.5 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"
                >
                  <Save size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setEditId(null)}
                  className="p-1.5 bg-slate-100 text-slate-500 rounded-lg hover:bg-slate-200"
                >
                  <X size={14} />
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm text-slate-700">
                  {item.text}
                </span>
                <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full capitalize">
                  {item.category}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setEditId(item.id);
                    setEditText(item.text);
                    setEditCat(item.category);
                  }}
                  className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"
                >
                  <Trash2 size={14} />
                </button>
              </>
            )}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="New challenge..."
          className="flex-1 text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <input
          value={newCat}
          onChange={(e) => setNewCat(e.target.value)}
          placeholder="Category"
          className="w-32 text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <button
          type="button"
          onClick={add}
          className="px-4 py-2 bg-indigo-500 text-white rounded-xl text-sm font-medium hover:bg-indigo-600 flex items-center gap-1"
        >
          <Plus size={16} /> Add
        </button>
      </div>
    </div>
  );
}

function AffirmationsTab({ backend }: { backend: MindMateBackend }) {
  const [items, setItems] = useState<Affirmation[]>([]);
  const [newText, setNewText] = useState("");

  useEffect(() => {
    backend
      .getAffirmations()
      .then(setItems)
      .catch(() => {});
  }, [backend]);

  const add = async () => {
    if (!newText.trim()) return;
    const a = await backend.addAffirmation(newText.trim());
    setItems((prev) => [...prev, a]);
    setNewText("");
  };

  const remove = async (id: bigint) => {
    await backend.removeAffirmation(id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">
        Daily Affirmations
      </h2>
      <div className="space-y-2 mb-6">
        {items.map((item) => (
          <div
            key={String(item.id)}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
          >
            <span className="flex-1 text-sm text-slate-700 italic">
              “{item.text}”
            </span>
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="New affirmation..."
          className="flex-1 text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <button
          type="button"
          onClick={add}
          className="px-4 py-2 bg-indigo-500 text-white rounded-xl text-sm font-medium hover:bg-indigo-600 flex items-center gap-1"
        >
          <Plus size={16} /> Add
        </button>
      </div>
    </div>
  );
}

function BusinessTab({ backend }: { backend: MindMateBackend }) {
  const [name, setName] = useState("");
  const [persona, setPersona] = useState("");
  const [greeting, setGreeting] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    backend
      .getBusinessConfig()
      .then((r) => {
        if (r[0]) {
          setName(r[0].name);
          setPersona(r[0].persona);
          setGreeting(r[0].greeting);
        }
      })
      .catch(() => {});
  }, [backend]);

  const save = async () => {
    await backend.saveBusinessConfig(name, persona, greeting);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm max-w-lg">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">
        Business Configuration
      </h2>
      <div className="space-y-4">
        <div>
          <label
            htmlFor="biz-name"
            className="text-xs font-medium text-slate-500 mb-1 block"
          >
            Business Name
          </label>
          <input
            id="biz-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="e.g. Acme Corp"
          />
        </div>
        <div>
          <label
            htmlFor="biz-persona"
            className="text-xs font-medium text-slate-500 mb-1 block"
          >
            Agent Persona
          </label>
          <textarea
            id="biz-persona"
            value={persona}
            onChange={(e) => setPersona(e.target.value)}
            rows={3}
            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
            placeholder="Describe the agent's personality and tone..."
          />
        </div>
        <div>
          <label
            htmlFor="biz-greeting"
            className="text-xs font-medium text-slate-500 mb-1 block"
          >
            Greeting Message
          </label>
          <input
            id="biz-greeting"
            value={greeting}
            onChange={(e) => setGreeting(e.target.value)}
            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="Hello! How can I help you today?"
          />
        </div>
        <button
          type="button"
          onClick={save}
          className="px-6 py-2.5 bg-indigo-500 text-white rounded-xl text-sm font-medium hover:bg-indigo-600 flex items-center gap-2 transition-colors"
        >
          <Save size={16} />
          {saved ? "Saved!" : "Save Configuration"}
        </button>
      </div>
    </div>
  );
}

function FAQTab({ backend }: { backend: MindMateBackend }) {
  const [items, setItems] = useState<FAQEntry[]>([]);
  const [editId, setEditId] = useState<bigint | null>(null);
  const [editQ, setEditQ] = useState("");
  const [editA, setEditA] = useState("");
  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");

  useEffect(() => {
    backend
      .getFAQEntries()
      .then(setItems)
      .catch(() => {});
  }, [backend]);

  const add = async () => {
    if (!newQ.trim() || !newA.trim()) return;
    const e = await backend.addFAQEntry(newQ.trim(), newA.trim());
    setItems((prev) => [...prev, e]);
    setNewQ("");
    setNewA("");
  };

  const remove = async (id: bigint) => {
    await backend.removeFAQEntry(id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const save = async () => {
    if (!editId) return;
    await backend.updateFAQEntry(editId, editQ, editA);
    setItems((prev) =>
      prev.map((i) =>
        i.id === editId ? { ...i, question: editQ, answer: editA } : i,
      ),
    );
    setEditId(null);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">FAQ Entries</h2>
      <div className="space-y-3 mb-6">
        {items.map((item) => (
          <div
            key={String(item.id)}
            className="p-4 rounded-xl bg-slate-50 border border-slate-200"
          >
            {editId === item.id ? (
              <div className="space-y-2">
                <input
                  value={editQ}
                  onChange={(e) => setEditQ(e.target.value)}
                  className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-1.5 outline-none"
                  placeholder="Question"
                />
                <textarea
                  value={editA}
                  onChange={(e) => setEditA(e.target.value)}
                  rows={2}
                  className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-1.5 outline-none resize-none"
                  placeholder="Answer"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={save}
                    className="px-3 py-1.5 bg-green-500 text-white rounded-lg text-xs font-medium hover:bg-green-600"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditId(null)}
                    className="px-3 py-1.5 bg-slate-200 text-slate-600 rounded-lg text-xs font-medium hover:bg-slate-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-slate-700">
                    {item.question}
                  </p>
                  <div className="flex gap-1 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditId(item.id);
                        setEditQ(item.question);
                        setEditA(item.answer);
                      }}
                      className="p-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-1">{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <input
          value={newQ}
          onChange={(e) => setNewQ(e.target.value)}
          placeholder="Question..."
          className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <input
          value={newA}
          onChange={(e) => setNewA(e.target.value)}
          placeholder="Answer..."
          className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <button
          type="button"
          onClick={add}
          className="px-4 py-2 bg-indigo-500 text-white rounded-xl text-sm font-medium hover:bg-indigo-600 flex items-center gap-1"
        >
          <Plus size={16} /> Add FAQ
        </button>
      </div>
    </div>
  );
}
