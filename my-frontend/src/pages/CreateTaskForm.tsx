import React, { useState } from "react";
import axios from "axios";
import "./CreateTaskForm.css";

const CreateTaskForm: React.FC<{ projectId?: string }> = ({ projectId }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState(3);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("access_token");

      // DTO conforme à ton backend
      const dto = {
        title,
        description: description || undefined,
        assigneeId: assigneeId || undefined,
        projectId: projectId || undefined,
        dueDate: dueDate || undefined,
        priority,
      };

      await axios.post("http://localhost:3000/tasks", dto, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Tâche créée avec succès !");
      setTitle("");
      setDescription("");
      setAssigneeId("");
      setDueDate("");
      setPriority(3);
    } catch (err: unknown) {
      const errorMessage = axios.isAxiosError(err) && err.response?.data?.message 
        ? err.response.data.message 
        : "Erreur lors de la création";
      setError(errorMessage);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h2>Créer une tâche</h2>

      <input
        type="text"
        placeholder="Titre de la tâche"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Description (optionnel)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="text"
        placeholder="Assignee ID (optionnel)"
        value={assigneeId}
        onChange={(e) => setAssigneeId(e.target.value)}
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(Number(e.target.value))}>
        <option value={1}>Priorité haute</option>
        <option value={2}>Priorité moyenne</option>
        <option value={3}>Priorité basse</option>
      </select>

      <button type="submit">Créer</button>

      {error && <p className="error">{error}</p>}
    </form>
  );
};

export default CreateTaskForm;
