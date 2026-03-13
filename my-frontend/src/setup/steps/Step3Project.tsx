import { useContext, useState } from "react";
import { SetupContext } from "../../context/SetupContext";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function Step3Project() {
  const { data, setData } = useContext(SetupContext);
  const [name, setName] = useState(data.projectName || "");
  const [description, setDescription] = useState(data.projectDescription || "");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onNext = async () => {
    if (!name.trim()) return;
    setLoading(true);

    try {
      const res = await api.post("/projects", { name, description });
      const project = res.data;
      setData({ ...data, projectName: name, projectDescription: description, projectId: project.id });
      navigate("/account-setup/task-types", { state: { projectId: project.id } });
    
    } catch (err) {
      console.error(err);
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex justify-center p-6">
      <div className="flex gap-6 w-full max-w-7xl">
        {/* Formulaire */}
        <div className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col gap-6">
          <div className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">Task Collab</div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
              Créez votre premier projet
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Donnez un nom et une courte description pour commencer.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-gray-700 dark:text-gray-200">Nom du projet</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ex : Lancement produit Q1"
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold text-gray-700 dark:text-gray-200">Description (optionnelle)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Quelques détails sur le projet..."
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
              />
            </div>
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
              disabled={!name || loading}
              className={`px-6 py-3 rounded-lg font-semibold text-white transition
                ${!name || loading ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-800"}`}
            >
              {loading ? "Création..." : "Créer & Suivant"}
            </button>
          </div>
        </div>

        {/* Agenda preview */}
        <div className="w-96 bg-gray-100 dark:bg-gray-700 p-6 rounded-lg shadow-inner flex flex-col gap-4 overflow-auto">
          <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Aperçu de votre configuration</h4>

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
              <div className="font-medium">{name || data.projectName || "—"}</div>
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
