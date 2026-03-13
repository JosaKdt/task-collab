import React, { useState } from "react";
import "./OutilsEquipe.css";

const outilsDisponibles = [
  "Gmail", "Google Drive", "Microsoft OneDrive", "Microsoft Outlook",
  "Microsoft Teams", "Slack", "Zoom", "Dropbox", "GitHub", "Figma",
  "Canva", "Jira Cloud", "Notion", "Salesforce", "Zendesk", "HubSpot",
  "Zapier", "Autre"
];

const OutilsEquipe: React.FC = () => {
  const [selection, setSelection] = useState<string[]>([]);

  const toggleOutil = (outil: string) => {
    setSelection((prev) =>
      prev.includes(outil)
        ? prev.filter((item) => item !== outil)
        : [...prev, outil]
    );
  };

  const handleContinue = () => {
    console.log("Outils sélectionnés :", selection);
    window.location.href = "/createproject";
  };

  return (
    <div className="outils-container">
      <div className="outils-form">
        <h1>Quels outils utilisez-vous ?</h1>
        <p className="outils-subtitle">
          L’application se connecte aux outils que votre équipe utilise tous les jours.
          Comprendre vos outils nous aidera à personnaliser l’expérience.
        </p>

        <div className="outils-grid">
          {outilsDisponibles.map((outil) => (
            <button
              key={outil}
              className={`outil-btn ${selection.includes(outil) ? "selected" : ""}`}
              onClick={() => toggleOutil(outil)}
            >
              {outil}
            </button>
          ))}
        </div>

        <button
          className="outils-continue"
          disabled={selection.length === 0}
          onClick={handleContinue}
        >
          Continuer
        </button>
      </div>

      <div className="outils-illustration">
        <div className="illustration-puzzle"></div>
      </div>
    </div>
  );
};

export default OutilsEquipe;
