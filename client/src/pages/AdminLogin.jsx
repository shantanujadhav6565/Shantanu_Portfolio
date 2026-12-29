
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiLock,
  FiUser,
  FiArrowLeft,
  FiShield,
} from "react-icons/fi";

function AdminLogin() {
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      if (!API_URL) {
        throw new Error("Server configuration is missing.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            username: username.trim(),
            password,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid username or password."
        );
      }

      setPassword("");
      navigate("/admin/dashboard", { replace: true });

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Please try again later."
          : err.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="admin-login-page">
      <div className="admin-login-card">

        <Link to="/" className="back-home">
          <FiArrowLeft />
          Back to Portfolio
        </Link>

        <div className="admin-icon">
          <FiShield />
        </div>

        <h1>Admin Login</h1>

        <p className="admin-subtitle">
          Secure access to your portfolio dashboard.
        </p>

        <form onSubmit={handleLogin}>

          <label htmlFor="admin-username">
            Username
          </label>

          <div className="admin-input">
            <FiUser />

            <input
              id="admin-username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              autoComplete="username"
              required
              disabled={loading}
            />
          </div>

          <label htmlFor="admin-password">
            Password
          </label>

          <div className="admin-input">
            <FiLock />

            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoComplete="current-password"
              required
              disabled={loading}
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={loading}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error && (
            <p
              className="admin-error"
              role="alert"
              style={{
                color: "#ff5555",
                fontSize: "14px",
                marginTop: "12px",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-submit"
            disabled={loading}
          >
            {loading ? "Authenticating..." : "Secure Login"}
            <FiLock />
          </button>

        </form>

        <p className="admin-security">
          <FiShield />
          Protected Administrator Access
        </p>

      </div>
    </section>
  );
}

export default AdminLogin;