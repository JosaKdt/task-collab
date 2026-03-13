import { useContext, useState, useEffect } from "react";
import { SetupContext } from "../../context/SetupContext";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../../api/axios";

export default function Step4TaskTypes() {
  const { data, setData } = useContext(SetupContext);
  const navigate = useNavigate();
  const location = useLocation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const projectId = data.projectId || (location.state as any)?.projectId;

  // État local pour les types de tâches
  const [types, setTypes] = useState<string[]>(data.taskTypes || []);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Synchronisation au cas où on revient sur le step
  useEffect(() => {
    if (data.taskTypes) setTypes(data.taskTypes);
  }, [data.taskTypes]);

  const addType = () => {
    const v = input.trim();
    if (!v || types.includes(v)) return;
    setTypes([...types, v]);
    setInput("");
  };

  const removeType = (t: string) => {
    setTypes(types.filter((x) => x !== t));
  };

  const onNext = async () => {
    if (!projectId) {
      alert("Project introuvable. Recommencez l'étape précédente.");
      return;
    }
    setLoading(true);
    try {
      await api.post(`/setup/project/${projectId}/task-types`, { types });
      setData({ ...data, taskTypes: types });
      navigate("/account-setup/statuses");
    } catch (err) {
      console.error(err);
      alert("Impossible d'enregistrer les types. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex justify-center p-6">
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-7xl">

        {/* Formulaire */}
        <div className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col gap-6">
          <div className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
            Task Collab
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
              Quels types de tâches souhaitez-vous utiliser ?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Ex : Feature, Bug, Documentation — ajoutez ceux que vous voulez.
            </p>
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ajouter un type (ex : Bug)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if(e.key === "Enter"){ e.preventDefault(); addType(); } }}
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
            />
            <button
              type="button"
              onClick={addType}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Ajouter
            </button>
          </div>

          {/* Types de tâches */}
          <div className="flex flex-wrap gap-3">
            {types.map((t) => (
              <div key={t} className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full">
                <span>{t}</span>
                <button onClick={() => removeType(t)} className="hover:text-red-600 transition">✕</button>
              </div>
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
              className={`px-6 py-3 rounded-lg font-semibold text-white transition ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-800"}`}
            >
              {loading ? "Enregistrement..." : "Suivant"}
            </button>
          </div>
        </div>

        {/* Agenda / Preview */}
        <div className="w-full lg:w-96 bg-gray-100 dark:bg-gray-700 p-6 rounded-lg shadow-inner flex flex-col gap-4 overflow-auto">
          <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Votre configuration
          </h4>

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
              <div className="font-medium">{types.length ? types.join(", ") : "—"}</div>
            </div>
            <div className="bg-pink-100 dark:bg-pink-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Statuts</div>
              <div className="font-medium">{data.statuses?.join(", ") || "—"}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
