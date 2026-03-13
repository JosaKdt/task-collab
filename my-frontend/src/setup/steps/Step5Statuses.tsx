import { useContext, useState } from "react";
import { SetupContext } from "../../context/SetupContext";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../../api/axios";

export default function Step5Statuses() {
  const { data, setData } = useContext(SetupContext);
  const navigate = useNavigate();
  const location = useLocation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const projectId = data.projectId || (location.state as any)?.projectId;

  const [input, setInput] = useState("");
  const [statuses, setStatuses] = useState<string[]>(data.statuses || ["To Do", "In Progress", "Review", "Done"]);
  const [loading, setLoading] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

  const addStatus = () => {
    const v = input.trim();
    if (!v) return;
    if (!statuses.includes(v)) {
      setStatuses((s) => [...s, v]);
      setInput("");
    }
  };

  const removeStatus = (s: string) => setStatuses((sArr) => sArr.filter((x) => x !== s));

  const toggleSelect = (s: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
    );
  };

  const onNext = async () => {
    if (!projectId) { alert("Project introuvable"); return; }
    setLoading(true);
    try {
      await api.post(`/setup/project/${projectId}/statuses`, { statuses });
      setData({ ...data, statuses });
      navigate("/account-setup/view");
    } catch (err) {
      console.error(err);
      alert("Impossible d'enregistrer les statuts.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex justify-center p-6">
      <div className="flex gap-6 w-full max-w-7xl">
        {/* Formulaire */}
        <div className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col gap-6">
          {/* Nom de l’appli */}
          <div className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">Task Collab</div>

          {/* Header principal */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
              Définissez les états de vos tâches
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Par défaut : À faire, En cours, Revue, Terminé. Modifiez si vous voulez.
            </p>
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ajouter un état (ex : En test)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addStatus(); } }}
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
            />
            <button
              type="button"
              onClick={addStatus}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Ajouter
            </button>
          </div>

          {/* Status checkboxes */}
          <div className="flex flex-wrap gap-3">
            {statuses.map((s) => (
              <label key={s} className="flex items-center gap-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={selectedStatuses.includes(s)}
                  onChange={() => toggleSelect(s)}
                  className="accent-black"
                />
                <span>{s}</span>
                <button type="button" onClick={() => removeStatus(s)} className="hover:text-red-600 transition">✕</button>
              </label>
            ))}
          </div>

          {/* Actions */}
          <div className="flex justify-between mt-auto">
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 rounded-lg font-semibold text-gray-700 bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Précédent
            </button>
            <button
              onClick={onNext}
              disabled={loading}
              className={`px-6 py-3 rounded-lg font-semibold text-white transition
                ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-800"}`}
            >
              {loading ? "Enregistrement..." : "Suivant"}
            </button>
          </div>
        </div>

        {/* Agenda style preview */}
        <div className="w-96 bg-gray-100 dark:bg-gray-700 p-6 rounded-lg shadow-inner flex flex-col gap-4 overflow-auto">
          <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Agenda de votre configuration</h4>

          <div className="flex flex-col gap-2">
            <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Rôle</div>
              <div className="font-medium">{data.role || "—"}</div>
            </div>
            <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Outils</div>
              <div className="font-medium">{data.tools?.join(", ") || "—"}</div>
            </div>
            <div className="bg-yellow-100 dark:bg-yellow-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Projet</div>
              <div className="font-medium">{data.projectName || "—"}</div>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Types de tâches</div>
              <div className="font-medium">{data.taskTypes?.join(", ") || "—"}</div>
            </div>
            <div className="bg-pink-100 dark:bg-pink-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Statuts sélectionnés</div>
              <div className="font-medium">{selectedStatuses.join(", ") || "—"}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
