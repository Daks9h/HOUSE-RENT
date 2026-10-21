import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../services/api";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    loginEmail: "",
    loginPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data } = await login(formData.loginEmail, formData.loginPassword);
      localStorage.setItem("userInfo", JSON.stringify(data));

      // Redirect based on type
      if (data.type === "Admin") navigate("/admin");
      else if (data.type === "Owner") navigate("/owner");
      else navigate("/renter");

      // Force reload to update Navbar status
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2 className="title">Welcome Back</h2>
          <p className="subtitle">
            Login to your account and explore properties.
          </p>
          {error && (
            <p
              className="error-msg"
              style={{
                color: "#e74a3b",
                textAlign: "center",
                marginTop: "10px",
              }}
            >
              {error}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="login-form" autoComplete="off">
          <input
            type="text"
            name="username"
            autoComplete="username"
            tabIndex={-1}
            style={{ display: "none" }}
          />
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            tabIndex={-1}
            style={{ display: "none" }}
          />
          <div className="form-group">
            <label htmlFor="login-email">
              Email Address <span className="required-star">*</span>
            </label>
            <input
              type="email"
              id="login-email"
              name="loginEmail"
              placeholder="Enter your email address"
              autoComplete="off"
              value={formData.loginEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <div className="label-row">
              <label htmlFor="login-password">
                Password <span className="required-star">*</span>
              </label>
              <Link to="/forgot-password" id="forgot-link">
                Forgot?
              </Link>
            </div>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                name="loginPassword"
                placeholder="Enter your password"
                autoComplete="new-password"
                value={formData.loginPassword}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Sign In"}
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <p className="signup-text">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
