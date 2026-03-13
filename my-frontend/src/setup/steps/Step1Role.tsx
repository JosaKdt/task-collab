import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SetupContext } from "../../context/SetupContext";
import api from "../../api/axios";
import { jwtDecode } from "jwt-decode";

const roles = ["Member", "Manager", "Director", "Freelance", "Student"];

export default function Step1Role() {
  const { data, setData } = useContext(SetupContext);
  const [selected, setSelected] = useState(data.role || "");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onNext = async () => {
    if (!selected) return;
    setLoading(true);
    setData({ role: selected });

    try {
      const token = localStorage.getItem("access_token");
      const decoded = token ? jwtDecode<{ sub: string }>(token) : null;
      const userId = decoded?.sub;

      if (userId) {
        await api.patch(`/users/${userId}`, { role: selected });
      }

      navigate("/account-setup/tools");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <div className="flex flex-1 gap-6 p-6">
        {/* Formulaire */}
        <div className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col gap-6">
          {/* Nom de l’appli */}
          <div className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">Task Collab</div>

          {/* Header principal */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              Bienvenue !
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Sélectionnez le rôle qui correspond le mieux à votre activité.
            </p>
          </div>

          {/* Role cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {roles.map((r) => (
              <div
                key={r}
                onClick={() => setSelected(r)}
                className={`
                  cursor-pointer p-6 rounded-xl border-2 transform transition-all duration-200
                  flex flex-col items-center justify-center gap-2
                  ${selected === r
                    ? "border-blue-600 bg-blue-50 dark:bg-blue-900 shadow-lg scale-105"
                    : "border-gray-300 dark:border-gray-700 hover:shadow-md hover:bg-gray-50 dark:hover:bg-gray-800"
                  }
                `}
              >
                <div className="text-xl font-semibold text-gray-800 dark:text-gray-100">{r}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Cliquez pour sélectionner</div>
              </div>
            ))}
          </div>

          {/* Next button */}
          <div className="flex justify-end mt-auto">
            <button
              onClick={onNext}
              disabled={!selected || loading}
              className={`
                px-6 py-3 rounded-lg font-semibold text-black transition-all
                ${selected
                  ? "bg-blue-600 hover:bg-black-500"
                  : "bg-blue-400 cursor-not-allowed"
                }
              `}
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
              <div className="font-medium">{selected || "Aucun"}</div>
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
          </div>
        </div>
      </div>
    </div>
  );
}
