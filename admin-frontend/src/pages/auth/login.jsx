import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.username.trim()) {
      setError("Please enter username or email.");
      return;
    }

    if (!formData.password.trim()) {
      setError("Please enter password.");
      return;
    }

    /*
      Backend login will be connected later.

      For now we only test the UI flow.
    */

    console.log("Login Data:", formData);

    navigate("/dashboard");
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* Logo */}

        <div className="login-logo">
          🍌
        </div>

        <h1>
          BananaHub Admin
        </h1>

        <p className="login-subtitle">
          Sign in to manage BananaHub
        </p>


        {/* Error */}

        {error && (
          <div className="login-error">
            ✕ {error}
          </div>
        )}


        {/* Form */}

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          {/* Username */}

          <div className="login-form-group">

            <label htmlFor="username">
              Username or Email
            </label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter username or email"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
            />

          </div>


          {/* Password */}

          <div className="login-form-group">

            <label htmlFor="password">
              Password
            </label>

            <div className="password-input-wrapper">

              <input
                id="password"
                name="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
              />

              <button
                type="button"
                className="show-password-button"
                onClick={() =>
                  setShowPassword(
                    (previous) => !previous
                  )
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>


          {/* Remember */}

          <div className="login-options">

            <label className="remember-me">

              <input
                type="checkbox"
              />

              <span>
                Remember me
              </span>

            </label>

          </div>


          {/* Login */}

          <button
            type="submit"
            className="login-button"
          >
            Login
          </button>

        </form>


        <div className="login-footer">
          BananaHub Admin Panel
        </div>

      </div>

    </div>
  );
}

export default Login;