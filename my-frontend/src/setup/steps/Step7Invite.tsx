import { useContext, useState } from "react";
import { SetupContext } from "../../context/SetupContext";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function Step7Invite() {
  const { data } = useContext(SetupContext);
  const navigate = useNavigate();
  const [emailsText, setEmailsText] = useState("");
  const [loading, setLoading] = useState(false);

  const onFinish = async () => {
    const emails = emailsText.split(",").map((s) => s.trim()).filter(Boolean);
    setLoading(true);
    try {
      if (data.projectId) {
        await api.post(`/projects/${data.projectId}/invite`, { emails });
      }
      navigate("/dashboard"); // final redirect
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 p-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          Invitez votre équipe
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Entrez les e-mails de vos collaborateurs, séparés par des virgules.
        </p>
      </div>

      {/* Textarea */}
      <textarea
        className="w-full max-w-4xl p-4 border-2 rounded-lg border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
        placeholder="a@ex.com, b@ex.com, c@ex.com"
        value={emailsText}
        onChange={(e) => setEmailsText(e.target.value)}
        rows={6}
      />

      {/* Actions */}
      <div className="flex justify-between w-full max-w-4xl mt-4">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 rounded-lg font-semibold text-gray-700 bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          Précédent
        </button>
        <button
          onClick={onFinish}
          disabled={loading}
          className={`px-6 py-3 rounded-lg font-semibold text-white transition ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500"
          }`}
        >
          {loading ? "Envoi..." : "Terminer"}
        </button>
      </div>
    </div>
  );
}
