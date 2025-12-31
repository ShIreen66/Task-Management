import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function TaskForm() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Low",
  });

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/tasks", task);
    navigate("/dashboard");
  };

  return (
    <form onSubmit={submit}>
      <h2>Create Task</h2>

      <input placeholder="Title" onChange={(e) => setTask({ ...task, title: e.target.value })} />
      <textarea placeholder="Description" onChange={(e) => setTask({ ...task, description: e.target.value })} />
      <input type="date" onChange={(e) => setTask({ ...task, dueDate: e.target.value })} />

      <select onChange={(e) => setTask({ ...task, priority: e.target.value })}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button>Create Task</button>
    </form>
  );
}
