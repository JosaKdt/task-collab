import { useContext, useState } from "react";
import { SetupContext } from "../../context/SetupContext";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../../api/axios";

const VIEWS = [
  { id: "list", label: "Liste", desc: "Vue compacte en liste" },
  { id: "board", label: "Tableau (Kanban)", desc: "Colonnes Kanban" },
  { id: "timeline", label: "Chronologie", desc: "Planification sur une timeline" },
  { id: "calendar", label: "Calendrier", desc: "Vue calendrier" },
];

export default function Step6ViewChoice() {
  const { data, setData } = useContext(SetupContext);
  const navigate = useNavigate();
  const location = useLocation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const projectId = data.projectId || (location.state as any)?.projectId;

  const [selected, setSelected] = useState<string>(data.view || "board");
  const [loading, setLoading] = useState(false);

  const onNext = async () => {
    if (!projectId) { alert("Project introuvable"); return; }
    setLoading(true);
    try {
      await api.patch(`/setup/project/${projectId}/view`, { view: selected });
      setData({ ...data, view: selected });
      navigate("/account-setup/invite");
    } catch (err) {
      console.error(err);
      alert("Impossible d'enregistrer la vue par défaut.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex justify-center p-6">
      <div className="flex gap-6 w-full max-w-7xl">
        {/* Grille principale */}
        <div className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col gap-6">
          {/* Nom de l’appli */}
          <div className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">Task Collab</div>

          {/* Header */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
              Comment voulez-vous voir vos tâches par défaut ?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Choisissez la vue que vous préférez pour commencer.
            </p>
          </div>

          {/* Vues */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VIEWS.map((v) => (
              <div
                key={v.id}
                onClick={() => setSelected(v.id)}
                className={`cursor-pointer p-6 rounded-xl border-2 transform transition-all duration-200 flex flex-col gap-2
                  ${selected === v.id
                    ? "border-blue-600 bg-blue-50 dark:bg-blue-900 shadow-lg scale-105"
                    : "border-gray-300 dark:border-gray-700 hover:shadow-md hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
              >
                <div className="font-semibold text-gray-800 dark:text-gray-100">{v.label}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{v.desc}</div>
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
              <div className="text-sm text-gray-600 dark:text-gray-300">Statuts</div>
              <div className="font-medium">{data.statuses?.join(", ") || "—"}</div>
            </div>
            <div className="bg-indigo-100 dark:bg-indigo-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Vue sélectionnée</div>
              <div className="font-medium">{selected}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
