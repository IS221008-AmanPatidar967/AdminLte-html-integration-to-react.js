import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";

export default function ViewUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find((u) => u.id === id);

  if (!user) {
    return <h3 className="text-center mt-5">User Not Found</h3>;
  }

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
                    className="profile-user-img img-fluid img-circle"
                    src="https://i.pinimg.com/736x/03/eb/d6/03ebd625cc0b9d636256ecc44c0ea324.jpg "
                    alt="User profile"
                  />
                  <h3 className="profile-username mt-2">{user.name}</h3>
                  <p className="text-muted">{user.email}</p>

                  <button
                    className="btn btn-secondary btn-block mt-3"
                    onClick={() => navigate(-1)}
                  >
                    Back
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT DETAILS CARD */}
            <div className="col-md-9">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">User Details</h3>
                </div>

                <div className="card-body">
                  <table className="table table-bordered">
                    <tbody>
                      <tr>
                        <th width="200">Name</th>
                        <td>{user.name}</td>
                      </tr>
                      <tr>
                        <th>Email</th>
                        <td>{user.email}</td>
                      </tr>
                      <tr>
                        <th>Mobile</th>
                        <td>{user.mobile}</td>
                      </tr>
                      <tr>
                        <th>Address</th>
                        <td>{user.address}</td>
                      </tr>
                      <tr>
                        <th>Gender</th>
                        <td>{user.gender}</td>
                      </tr>
                      <tr>
                        <th>Age</th>
                        <td>{user.Age}</td>
                      </tr>
                    </tbody>
                  </table>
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
