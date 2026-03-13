import { useState } from "react";
import "./CreateProject.css";

export default function CreateProject() {
  const [projectName, setProjectName] = useState("");

  const handleContinue = () => {
    if (!projectName.trim()) {
      alert("Veuillez entrer un nom de projet");
      return;
    }

    // redirection ou sauvegarde backend
    console.log("Projet : ", projectName);
  };

  return (
    <div className="project-container">
      {/* Zone gauche */}
      <div className="project-left">
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>

        <h1>Préparons votre<br/>premier projet</h1>

        <label className="question">
          Sur quoi travaillez-vous en ce moment avec votre équipe ?
        </label>

        <input
          type="text"
          placeholder="ex : gestion des étudiants"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          className="project-input"
        />

        <button className="btn-continue" onClick={handleContinue}>
          Continuer
        </button>
      </div>

      {/* Zone droite */}
      <div className="project-right">
        <div className="project-preview">
          <div className="preview-header">
            <div className="circle red"></div>
            <div className="circle yellow"></div>
            <div className="circle green"></div>
          </div>

          <div className="preview-body">
            <div className="preview-icon">📋</div>
            <h2>{projectName || "Nom du projet"}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}
