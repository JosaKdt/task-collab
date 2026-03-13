import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css"; // CSS personnalisé

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // rôle par défaut
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("http://localhost:3000/auth/register", {
        fullname,
        email,
        password,
        role,
      });

      // redirection vers la page login après succès
      navigate("/account-setup");
    } catch (err: unknown) {
  // Affiche toute l'erreur dans la console pour le debug
  console.error(err);

  if (axios.isAxiosError(err)) {
    // Affiche la réponse complète du serveur
    console.log('Réponse du backend :', err.response);

    // Met à jour le message d'erreur affiché à l'utilisateur
    setError(
      err.response?.data?.message || // si le backend renvoie un message
      err.response?.data ||           // sinon affiche les données brutes
      'Une erreur est survenue, veuillez réessayer.' // fallback
    );
  } else {
    setError('Une erreur est survenue, veuillez réessayer.');
  }
}

  };

  return (
    <div className="register-container">
      <h1>Inscription</h1>
      <form onSubmit={handleSubmit} className="register-form">
        {error && <p className="register-error">{error}</p>}

        <input
          type="text"
          placeholder="Nom complet"
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">Utilisateur</option>
          <option value="manager">Manager</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">S’inscrire</button>
      </form>

      <p>
        Déjà inscrit ? <Link to="/login">Connexion</Link>
      </p>
    </div>
  );
};

export default Register;
