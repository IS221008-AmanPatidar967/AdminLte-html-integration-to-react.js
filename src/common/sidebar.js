import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="main-sidebar sidebar-dark-primary elevation-4">
      {/* User Panel */}
      <div className="user-panel mt-3 pb-3 mb-3 d-flex">
        <div className="image">
          <img
            src="dist/img/user2-160x160.jpg"
            className="img-circle elevation-2"
            alt="User"
          />
        </div>
        <div className="info">
          <a href="#" className="d-block">
            Alexander Pierce
          </a>
        </div>
      </div>

      {/* Sidebar Menu */}
      <nav className="mt-2">
        <ul
          className="nav nav-pills nav-sidebar flex-column"
          data-widget="treeview"
          role="menu"
          data-accordion="false"
        >
          {/* Dashboard */}
          <li className="nav-item has-treeview menu-open">
            <Link to="/dashboard" className="nav-link active">
              <i className="nav-icon fas fa-tachometer-alt"></i>
              <p>Dashboard</p>
            </Link>
          </li>

          {/* Users */}
          <li className="nav-item has-treeview  menu-open">
            <a href="#" className="nav-link">
              <i className="nav-icon fas fa-users"></i>
              <p>
                Users
                <i className="right fas fa-angle-left"></i>
              </p>
            </a>
            <ul className="">
              <Link to="/users/new" className="nav-link">
                <i className="far fa-circle nav-icon"></i>
                <p>New User</p>
              </Link>

              <Link to="/users/all" className="nav-link">
                <i className="far fa-circle nav-icon"></i>
                <p>All Users</p>
              </Link>
            </ul>
          </li>

          {/* Users */}
          <li className="nav-item has-treeview  menu-open">
            <a href="#" className="nav-link">
              <i className="nav-icon fas fa-users"></i>
              <p>
                Master
                <i className="right fas fa-angle-left"></i>
              </p>
            </a>
            <ul className="">
              <Link to="/masters/add" className="nav-link">
                <i className="far fa-circle nav-icon"></i>
                <p>Add Master</p>
              </Link>

              <Link to="/masters/all" className="nav-link">
                <i className="far fa-circle nav-icon"></i>
                <p> All Master</p>
              </Link>
            </ul>
          </li>
<li className="nav-item mt-3 px-2">
  <button
  
    className="btn btn-danger w-100 text-start text-white"
    style={{ borderRadius: "6px" }}
    onClick={() => navigate("/logout")}
    
  >
    <i className="fas fa-sign-out-alt me-2"></i>
    Logout
  </button>
</li>
        </ul>
      </nav>
    </aside>
  );
}
