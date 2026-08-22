import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    username: "admin",
    email: "admin@bananahub.com",
  });

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPassword((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleProfileSubmit = (event) => {
    event.preventDefault();

    console.log("Profile:", profile);

    setMessage("✓ Profile updated successfully");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    if (
      password.newPassword !==
      password.confirmPassword
    ) {
      setMessage("✕ Passwords do not match");
      return;
    }

    if (password.newPassword.length < 6) {
      setMessage(
        "✕ Password must be at least 6 characters"
      );
      return;
    }

    console.log("Password:", password);

    setPassword({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setMessage("✓ Password changed successfully");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handleLogout = () => {
    // JWT logout will be connected later.

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <div className="settings-page">

      {/* Header */}

      <div className="settings-header">

        <div>
          <h1>Settings</h1>

          <p>
            Manage your BananaHub admin account
          </p>
        </div>

      </div>


      {/* Message */}

      {message && (
        <div
          className={
            message.startsWith("✓")
              ? "settings-success"
              : "settings-error"
          }
        >
          {message}
        </div>
      )}


      {/* Profile */}

      <section className="settings-section">

        <div className="settings-section-heading">

          <h2>
            Admin Profile
          </h2>

          <p>
            Update your admin profile information.
          </p>

        </div>


        <form onSubmit={handleProfileSubmit}>

          <div className="settings-form-group">

            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              value={profile.username}
              onChange={handleProfileChange}
            />

          </div>


          <div className="settings-form-group">

            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleProfileChange}
            />

          </div>


          <button
            type="submit"
            className="save-profile-button"
          >
            Save Profile
          </button>

        </form>

      </section>


      {/* Change Password */}

      <section className="settings-section">

        <div className="settings-section-heading">

          <h2>
            Change Password
          </h2>

          <p>
            Update your admin account password.
          </p>

        </div>


        <form onSubmit={handlePasswordSubmit}>

          <div className="settings-form-group">

            <label htmlFor="currentPassword">
              Current Password
            </label>

            <input
              id="currentPassword"
              name="currentPassword"
              type="password"
              value={password.currentPassword}
              onChange={handlePasswordChange}
              required
            />

          </div>


          <div className="settings-form-group">

            <label htmlFor="newPassword">
              New Password
            </label>

            <input
              id="newPassword"
              name="newPassword"
              type="password"
              value={password.newPassword}
              onChange={handlePasswordChange}
              required
            />

          </div>


          <div className="settings-form-group">

            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={password.confirmPassword}
              onChange={handlePasswordChange}
              required
            />

          </div>


          <button
            type="submit"
            className="change-password-button"
          >
            Change Password
          </button>

        </form>

      </section>


      {/* Logout */}

      <section className="settings-section logout-section">

        <div>

          <h2>
            Logout
          </h2>

          <p>
            Sign out from your BananaHub Admin account.
          </p>

        </div>


        <button
          type="button"
          className="settings-logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </section>

    </div>
  );
}

export default Settings;