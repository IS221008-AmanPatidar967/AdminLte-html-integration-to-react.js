import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";
import { toast } from "react-toastify";


export default function NewUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    gender: "",
    
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Generate auto increment unique ID
    const newId = savedUsers.length + 1;

    // Create new user object with ID
    const newUser = { id: newId, ...form };

    // Save to localStorage
    savedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(savedUsers));

    navigate("/users/all");
    toast.success("User Added Successfully!");

  };

  return (
    <div className="wrapper">
      <Header />
      <Sidebar />

      <div className="content-wrapper p-5">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-md-10">   {/* Width control here */}
        <div className="card">

          <div className="card-header">
            <h3 className="card-title">Add New User</h3>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>User Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group mt-2">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group mt-2">
                <label>Mobile</label>
                <input
                  type="mobile"
                  name="mobile"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group mt-2">
                <label>Address</label>
                <input
                  type="address"
                  name="address"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>Gender</label>
                <select
                  name="gender"
                  className="form-control"
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled selected>
                    Select Gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Others">Others</option>
                </select>
              </div>
             
              <div className="form-group mt-2">
                <label>Age</label>
                <input
                  type="number"
                  name="Age"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>


              <button className="btn btn-primary mt-3" type="submit">
                Save User
              </button>
            </form>
          </div>
        </div>
      </div>
</div>
</div>
</div>
      <Footer />
    </div>
  );
}
