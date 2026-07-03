import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

export default function AllMasters() {
  const [masters, setMasters] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Load masters from localStorage
  useEffect(() => {
    const savedMasters = JSON.parse(localStorage.getItem("masters")) || [];
    setMasters(savedMasters);
  }, [location]);

  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>Are you sure you want to delete this master?</p>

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
                setMasters((prevMasters) => {
                  const updatedMasters = prevMasters.filter((u) => u.id !== id);
                  localStorage.setItem("masters", JSON.stringify(updatedMasters));
                  return updatedMasters;
                });
                

                toast.success("Master Deleted Successfully!");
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
                <h1>Masters Table</h1>
              </div>

              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item">Home</li>
                  <li className="breadcrumb-item active">Masters</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">All Registered Masters</h3>
            </div>

            <div className="card-body table-responsive">
              <table className="table table-bordered table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Master Name</th>
                    <th>Contact No.</th>
                   
                    <th width="150">Action</th>
                  </tr>
                </thead>

                <tbody>
  {masters.length === 0 ? (
    <tr>
      <td colSpan="4" className="text-center">
        No Masters Found
      </td>
    </tr>
  ) : (
    masters.map((master) => (
      <tr key={master.id}>
        <td>{master.id}</td>
        <td>{master.name}</td>
        <td>{master.mobile}</td>
        <td>
          <div className="d-flex justify-content-between">
            <button
              className="btn btn-info btn-sm"
              onClick={() => navigate(`/view-master/${master.id}`)}
            >
              <i className="fas fa-eye"></i>
            </button>

            <button
              className="btn btn-warning btn-sm"
              onClick={() => navigate(`/edit-master/${master.id}`)}
            >
              <i className="fas fa-edit"></i>
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(master.id)}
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
