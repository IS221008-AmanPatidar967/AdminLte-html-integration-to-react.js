import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      alert("Password mismatch");
      return;
    }

    alert("Registration Successful!");

    // Redirect to Login page (your login is at "/")
    navigate("/");
  };

  return (
    <div className="register-page" style={{ minHeight: "100vh" }}>
      <div className="register-box">
        <div className="card card-outline card-primary">
          <div className="card-header text-center">
            <h1><b>Register</b></h1>
          </div>

          <div className="card-body">
            <p className="login-box-msg">Create your account</p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="form-control mb-3"
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control mb-3"
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="form-control mb-3"
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="confirm"
                placeholder="Retype Password"
                className="form-control mb-3"
                onChange={handleChange}
                required
              />

              <div className="row">
                <div className="col-8">
                  <Link to="/">Already have account?</Link>
                </div>
                <div className="col-4">
                  <button type="submit" className="btn btn-primary btn-block">
                    Register
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
