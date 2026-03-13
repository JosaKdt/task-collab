import React, { useState } from "react";
import "./Questionnaire.css";

const Questionnaire: React.FC = () => {
  const [poste, setPoste] = useState("");
  const [fonction, setFonction] = useState("");
  const [objectif, setObjectif] = useState("");

  const isDisabled = !poste || !fonction || !objectif;

  const handleContinue = () => {
    // Redirection vers dashboard ou choix d'équipe
    window.location.href = "/outils-equipe";
  };

  return (
    <div className="questionnaire-container">
      <div className="form-section">
        <h1>Dites-nous en plus sur votre travail</h1>
        <p className="subtitle">
          Ces informations nous permettront d’adapter l’application à vos besoins
          et vous aider à mieux collaborer avec votre équipe.
        </p>

        <div className="form-group">
          <label>Quel poste occupez-vous ?</label>
          <select value={poste} onChange={(e) => setPoste(e.target.value)}>
            <option value="Membre d'équipe">Membre d'équipe</option>
            <option value="Manager">Manager</option>
            <option value="Directeur">Directeur</option>
            <option value="Dirigeant">Dirigeant(vice-président, cadre sup )</option>
            <option value="Chef d'entreprise">Chef d'entreprise</option>
            <option value="Indépendant">Indépendant</option>
            <option value="Etudiant">Etudiant</option>
            <option value="Autre">Autre</option>
            <option value="Je ne préfère pas répondre ">Je ne préfère pas répondre </option>
          </select>
        </div>

        <div className="form-group">
          <label>Quelle fonction décrit le mieux votre travail ?</label>
          <select value={fonction} onChange={(e) => setFonction(e.target.value)}>

            <option value="Assistant administratif">Assistant administratif</option>
            <option value="Collecte de fonds">Collecte de fonds</option>
            <option value="Communications">Communications</option>
            <option value="Conception">Conception</option>
            <option value="Données ou analyse ">Données ou analyse</option>
            <option value="Expérience client">Expérience client</option>
            <option value="Finance ou Comptabilité">Finance ou Comptabilité</option>
            <option value="Gestion de produit">Gestion de produit</option>
            <option value="Gestion de projet ou de programme ">Gestion de projet ou de programme</option>
            <option value="Informatique (IT)">Informatique (IT)</option>
            <option value="Ingénerie">Ingénerie</option>
            <option value="Juridique">Juridique</option>
            <option value="Marketing">Marketing</option>
            <option value="Opérations">Opérations</option>
            <option value="Profestionnel de l'éducation">Profestionnel de l'éducation</option>
            <option value="Recherche et développement">Recherche et développement</option>
            <option value="Ressources humaines">Ressources humaines</option>
            <option value="Service commercial">Service commercial</option>
            <option value="Autre ">Autre</option>
            <option value="Je préfère ne pas répondre">Je préfère ne pas répondre</option>
          </select>
        </div>

        <div className="form-group">
          <label>Que souhaitez-vous faire avec l’application ?</label>
          <select value={objectif} onChange={(e) => setObjectif(e.target.value)}>
            <option value="Gestion du calendrier de contenu">Gestion du calendrier de contenu </option>
            <option value="Planification organisationnelle">Planification organisationnelle</option>
            <option value="Réception de travail">SRéception de travail</option>
            <option value="Planification statégique">Planification statégique </option>
            <option value="Organisation d'événements">Organisation d'événements</option>
            <option value="Révision et approbation du travail">Révision et approbation du travail</option>
            <option value="Planification des ressources">Planification des ressources</option>
            <option value="Lancement de produit ou de programme">Lancement de produit ou de programme</option>
            <option value="Acceuil des employés">Acceuil des employés</option>
            <option value="Gestion de campagnes">Gestion de campagnes</option>
            <option value="Gestion de projet">Gestion de projet</option>
            <option value="Gestion de portefeuille">Gestion de portefeuille</option>
            <option value="Gestion des ressources">Gestion des ressources</option>
            <option value="Gestion des objectifs">Gestion des objectifs</option>
            <option value="Autre">Autre</option>
            <option value="Je préfère ne pas répondre">Je préfère ne pas répondre</option>
          </select>
        </div>

        <button
          className="continue-btn"
          disabled={isDisabled}
          onClick={handleContinue}
        >
          Continuer
        </button>
      </div>

      <div className="illustration-section">
        <div className="illustration-icon">
  <svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
</div>

      </div>
    </div>
  );
};

export default Questionnaire;
