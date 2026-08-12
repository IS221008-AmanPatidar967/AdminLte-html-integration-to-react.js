import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";
import { toast } from "react-toastify";


export default function NewCustomer() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    mobile: "",
  
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const savedCustomers = JSON.parse(localStorage.getItem("customers")) || [];
  
    const nextNumber = savedCustomers.length + 1;
    const newId = "Cust" + String(nextNumber).padStart(3, "0");
  
    const newCustomer = { id: newId, ...form };
  
    savedCustomers.push(newCustomer);
    localStorage.setItem("customers", JSON.stringify(savedCustomers));
  
    toast.success("Customer Added Successfully!");
    navigate("/customers/all");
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
            <h3 className="card-title">Add New Customer</h3>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Customer Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>


              <div className="form-group mt-2">
                <label>Contact No.</label>
                <input
                  type="mobile"
                  name="mobile"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <button className="btn btn-primary mt-3" type="submit">
                Save Customer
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

