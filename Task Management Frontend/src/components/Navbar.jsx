import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h3>Task Manager</h3>

      {token && (
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/create-task">Create Task</Link>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  );
}
