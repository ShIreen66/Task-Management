import { useState } from "react";
import API from "../api/axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // 👈 error state
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError(""); // reset error

    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      // 👇 backend se aane wala error message
      if (err.response && err.response.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Invalid email or password");
      }
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>

      {/* ❌ Error Message */}
      {error && <p className="error-msg">{error}</p>}

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button>Login</button>

      <p style={{ textAlign: "center" }}>
        New user? <Link to="/register">Register</Link>
      </p>
    </form>
  );
}
