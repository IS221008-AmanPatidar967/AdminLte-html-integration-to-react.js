import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Forgot() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Request password reset for:", email);

    // Simulate success → go to Reset page
    navigate("/reset");
  };

  return (
    <div className="hold-transition login-page">
      <div className="login-box">
        <div className="login-logo">
          <span><b>Admin</b>LTE</span>
        </div>

        <div className="card">
          <div className="card-body login-card-body">
            <p className="login-box-msg">You forgot your password? Recover it here.</p>

            <form onSubmit={handleSubmit}>
              <div className="input-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-envelope"></span>
                  </div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Request New Password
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
