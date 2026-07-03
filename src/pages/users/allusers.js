import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

export default function AllUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Load users from localStorage
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(savedUsers);
  }, [location]);

  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>Are you sure you want to delete this user?</p>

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
                setUsers((prevUsers) => {
                  const updatedUsers = prevUsers.filter((u) => u.id !== id);
                  localStorage.setItem("users", JSON.stringify(updatedUsers));
                  return updatedUsers;
                });

                toast.success("User Deleted Successfully!");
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
                <h1>Users Table</h1>
              </div>

              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item">Home</li>
                  <li className="breadcrumb-item active">Users</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">All Registered Users</h3>
            </div>

            <div className="card-body table-responsive">
              <table className="table table-bordered table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Address</th>
                    <th>Gender</th>
                    <th>Age</th>
                    <th width="150">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center">
                        No Users Found
                      </td>
                    </tr>
                  ) : (
                    users.map((user, index) => (
                      <tr key={user.id}>
                        <td>{index + 1}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.mobile}</td>
                        <td>{user.address}</td>
                        <td>{user.gender}</td>
                        <td>{user.Age}</td>
                        <td style={{ minWidth: "px" }}>
                          <div className="d-flex justify-content-between">
                            <button
                              className="btn btn-info btn-sm"
                              onClick={() => navigate(`/view-user/${user.id}`)}
                            >
                              <i className="fas fa-eye"></i>
                            </button>

                            <button
                              className="btn btn-warning btn-sm"
                              onClick={() => navigate(`/edit-user/${user.id}`)}
                            >
                              <i className="fas fa-edit"></i>
                            </button>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(user.id)}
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
