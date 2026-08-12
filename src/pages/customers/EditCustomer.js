import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";
import { toast } from "react-toastify";

export default function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const customers = JSON.parse(localStorage.getItem("customers")) || [];
const customerIndex = customers.findIndex((u) => u.id === id);
const customerData = customers[customerIndex];

const [form, setForm] = useState(customerData);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
  
    customers[customerIndex] = form;
    localStorage.setItem("customers", JSON.stringify(customers));
  
    toast.success("customer Updated!");
    navigate("/customers/all");
  };
  


//   if (!form) {
//     return <h3 className="text-center mt-5">Customer Not Found</h3>;
//   }

  return (
    <div className="wrapper">
      <Header />
      <Sidebar />

      <div className="content-wrapper p-3">
        <div className="container-fluid">
          <div className="row">

            {/* LEFT PROFILE CARD */}
            <div className="col-md-3">
              <div className="card card-primary card-outline">
                <div className="card-body box-profile text-center">
                  <img
                    className="profile-Customer-img img-fluid img-circle"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRklG796CJHkSHAgSHfh9X222QaS4SASkgF4w&s"
                    alt="Customer profile"
                  />
                  <h3 className="profile-Customername mt-2">{form.name}</h3>
                  <p className="text-muted">{form.email}</p>

                  <button
                    className="btn btn-secondary btn-block mt-3"
                    onClick={() => navigate(-1)}
                  >
                    Back
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT EDIT FORM */}
            <div className="col-md-9">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Edit Customer Details</h3>
                </div>

                <div className="card-body">
                  <form onSubmit={handleUpdate}>
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>

                  

                    <div className="form-group">
                      <label>Contact No.</label>
                      <input
                        type="text"
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>

                   

                    <button type="submit" className="btn btn-success mt-3">
                      Update Customer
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
