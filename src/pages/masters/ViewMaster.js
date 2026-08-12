import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";

export default function ViewMaster() {
  const { id } = useParams();
  const navigate = useNavigate();

  const masters = JSON.parse(localStorage.getItem("masters")) || [];
  const master = masters.find((u) => u.id === id);

  if (!master) {
    return <h3 className="text-center mt-5">Master Not Found</h3>;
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
                    className="profile-master-img img-fluid img-circle"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRklG796CJHkSHAgSHfh9X222QaS4SASkgF4w&s"
                    alt="User profile"
                  />
                  <h3 className="profile-mastername mt-2">{master.name}</h3>
                  <p className="text-muted">{master.email}</p>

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
                  <h3 className="card-title">Master Details</h3>
                </div>

                <div className="card-body">
                  <table className="table table-bordered">
                    <tbody>
                      <tr>
                        <th width="200">Name</th>
                        <td>{master.name}</td>
                      </tr>
                     
                      <tr>
                        <th>Mobile</th>
                        <td>{master.mobile}</td>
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
