import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../../services/api";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    registerEmail: "",
    registerPassword: "",
    type: "Renter",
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
      const payload = {
        name: formData.fullName,
        email: formData.registerEmail,
        password: formData.registerPassword,
        type: formData.type,
      };
      const { data } = await register(payload);
      localStorage.setItem("userInfo", JSON.stringify(data));

      if (data.type === "Owner") navigate("/owner");
      else navigate("/renter");

      // Force reload to update Navbar status
      window.location.reload();
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h2 className="title">Create Account</h2>
          <p className="subtitle">Join our platform and start your search.</p>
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

        <form
          onSubmit={handleSubmit}
          className="register-form"
          autoComplete="off"
        >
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
            <label htmlFor="register-name">
              Full Name <span className="required-star">*</span>
            </label>
            <input
              type="text"
              id="register-name"
              name="fullName"
              placeholder="Enter your full name"
              autoComplete="off"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-email">
              Email Address <span className="required-star">*</span>
            </label>
            <input
              type="email"
              id="register-email"
              name="registerEmail"
              placeholder="Enter your email address"
              autoComplete="off"
              value={formData.registerEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-password">
              Password <span className="required-star">*</span>
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="register-password"
                name="registerPassword"
                placeholder="Create a password"
                autoComplete="new-password"
                value={formData.registerPassword}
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

          <div className="form-group">
            <label>I am a:</label>
            <div className="role-selector">
              <label
                className={`role-option ${formData.type === "Renter" ? "active" : ""}`}
              >
                <input
                  type="radio"
                  name="type"
                  value="Renter"
                  checked={formData.type === "Renter"}
                  onChange={handleChange}
                />
                Renter
              </label>
              <label
                className={`role-option ${formData.type === "Owner" ? "active" : ""}`}
              >
                <input
                  type="radio"
                  name="type"
                  value="Owner"
                  checked={formData.type === "Owner"}
                  onChange={handleChange}
                />
                Owner
              </label>
            </div>
          </div>

          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="login-text">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
