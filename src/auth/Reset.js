import { Link } from "react-router-dom";
import { useState } from "react";

export default function Reset() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Password reset to:", password);
    // Redirect to login after success
    window.location.href = "/";
  };

  return (
    <div className="hold-transition login-page">
      <div className="login-box">
        <div className="login-logo">
          <a href="/"><b>Admin</b>LTE</a>
        </div>

        <div className="card">
          <div className="card-body login-card-body">
            <p className="login-box-msg">
              You are one step away from your new password.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="input-group mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-lock"></span>
                  </div>
                </div>
              </div>

              <div className="input-group mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm Password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-lock"></span>
                  </div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Change Password
              </button>
            </form>

            <p className="mt-3 mb-1">
              <Link to="/">Back to Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
