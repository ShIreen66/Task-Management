import { Link } from "react-router-dom";
import API from "../api/axios";

export default function TaskCard({ task, refresh }) {
  const priorityColors = {
    High: "red",
    Medium: "orange",
    Low: "green",
  };

  const toggleStatus = async () => {
    await API.patch(`/tasks/${task._id}`, {
      status: task.status === "pending" ? "completed" : "pending",
    });
    refresh();
  };

  const deleteTask = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await API.delete(`/tasks/${task._id}`);
      refresh();
    }
  };

  return (
    <div className="task-card" style={{ borderLeft: `5px solid ${priorityColors[task.priority]}` }}>
      <h4>{task.title}</h4>
      <p>Due: {task.dueDate}</p>
      <p>Status: {task.status}</p>

      <div className="actions">
        <Link to={`/task/${task._id}`}>View</Link>
        <button onClick={toggleStatus}>Toggle Status</button>
        <button onClick={deleteTask}>Delete</button>
      </div>
    </div>
  );
}
