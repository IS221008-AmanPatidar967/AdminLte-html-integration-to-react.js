import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

export default function AllCustomers() {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Load customers from localStorage
  useEffect(() => {
    const savedCustomers = JSON.parse(localStorage.getItem("customers")) || [];
    setCustomers(savedCustomers);
  }, [location]);

  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>Are you sure you want to delete this customer?</p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "10px",
            }}
          >
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                setCustomers((prevCustomers) => {
                  const updatedCustomers = prevCustomers.filter((u) => u.id !== id);
                  localStorage.setItem("customers", JSON.stringify(updatedCustomers));
                  return updatedCustomers;
                });
                

                toast.success("Customer Deleted Successfully!");
                closeToast();
              }}
            >
              Yes
            </button>

            <button className="btn btn-secondary btn-sm" onClick={closeToast}>
              No
            </button>
          </div>
        </div>
      ),
      { autoClose: false }
    );
  };
  return (
    <div className="wrapper">
      <Header />
      <Sidebar />

      <div className="content-wrapper p-3">
        <section className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1>Customers Table</h1>
              </div>

              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item">Home</li>
                  <li className="breadcrumb-item active">Customers</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">All Registered Customers</h3>
            </div>

            <div className="card-body table-responsive">
              <table className="table table-bordered table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer Name</th>
                    <th>Contact No.</th>
                   
                    <th width="150">Action</th>
                  </tr>
                </thead>

                <tbody>
  {customers.length === 0 ? (
    <tr>
      <td colSpan="4" className="text-center">
        No Customers Found
      </td>
    </tr>
  ) : (
    customers.map((customer) => (
      <tr key={customer.id}>
        <td>{customer.id}</td>
        <td>{customer.name}</td>
        <td>{customer.mobile}</td>
        <td>
          <div className="d-flex justify-content-between">
            <button
              className="btn btn-info btn-sm"
              onClick={() => navigate(`/view-customer/${customer.id}`)}
            >
              <i className="fas fa-eye"></i>
            </button>

            <button
              className="btn btn-warning btn-sm"
              onClick={() => navigate(`/edit-customer/${customer.id}`)}
            >
              <i className="fas fa-edit"></i>
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(customer.id)}
            >
              <i className="fas fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    ))
  )}
</tbody>

              </table>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
