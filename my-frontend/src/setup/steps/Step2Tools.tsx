import { useContext, useState } from "react";
import { SetupContext } from "../../context/SetupContext";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { jwtDecode } from "jwt-decode";

const TOOL_OPTIONS = ["Slack", "Gmail", "Trello", "Notion", "Jira", "GitHub", "Figma", "Drive"];

export default function Step2Tools() {
  const { data, setData } = useContext(SetupContext);
  const [selected, setSelected] = useState<string[]>(data.tools || []);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toggle = (tool: string) =>
    setSelected((s) => (s.includes(tool) ? s.filter((x) => x !== tool) : [...s, tool]));

  const onNext = async () => {
    if (selected.length === 0) return;
    setLoading(true);
    setData({ tools: selected });

    try {
      const token = localStorage.getItem("access_token");
      const decoded = token ? jwtDecode<{ sub: string }>(token) : null;
      const userId = decoded?.sub;
      if (userId) {
        await api.patch(`/users/${userId}`, { toolsUsed: selected });
      }
      navigate("/account-setup/project");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <div className="flex flex-1 gap-6 p-6">
        {/* Formulaire à gauche */}
        <div className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col gap-6">
          {/* Nom de l’appli */}
          <div className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2">Task Collab</div>

          {/* Header principal */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-1">
              Quels outils utilisez-vous ?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Sélectionnez tous les outils que vous utilisez dans votre travail.
            </p>
          </div>

          {/* Tools grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {TOOL_OPTIONS.map((tool) => (
              <div
                key={tool}
                onClick={() => toggle(tool)}
                className={`cursor-pointer p-4 rounded-lg border-2 flex flex-col items-center justify-center gap-1 transition-all duration-200
                  ${selected.includes(tool)
                    ? "border-black bg-gray-100 dark:bg-gray-800 shadow-md scale-105"
                    : "border-gray-300 dark:border-gray-700 hover:shadow-md hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
              >
                <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{tool[0]}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{tool}</div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex justify-between mt-auto">
            <button
              onClick={() => navigate(-1)}
              className="px-5 py-2 rounded-lg font-semibold text-gray-700 bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Précédent
            </button>
            <button
              onClick={onNext}
              disabled={loading || selected.length === 0}
              className={`px-5 py-2 rounded-lg font-semibold text-white transition
                ${selected.length > 0 ? "bg-black hover:bg-gray-800" : "bg-gray-400 cursor-not-allowed"}`}
            >
              {loading ? "Enregistrement..." : "Suivant"}
            </button>
          </div>
        </div>

        {/* Agenda à droite */}
        <div className="w-96 bg-gray-100 dark:bg-gray-700 p-6 rounded-lg shadow-inner flex flex-col gap-4 overflow-auto">
          <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Agenda de votre configuration
          </h4>

          <div className="flex flex-col gap-2">
            <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Rôle</div>
              <div className="font-medium">{data.role || "—"}</div>
            </div>

            <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3 shadow-sm">
              <div className="text-sm text-gray-600 dark:text-gray-300">Outils</div>
              <div className="font-medium">{selected.length > 0 ? selected.join(", ") : "—"}</div>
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
          </div>
        </div>
      </div>
    </div>
  );
}
