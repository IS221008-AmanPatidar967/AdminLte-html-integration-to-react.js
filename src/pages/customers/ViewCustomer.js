import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../common/header";
import Sidebar from "../../common/sidebar";
import Footer from "../../common/footer";

export default function ViewMaster() {
  const { id } = useParams();
  const navigate = useNavigate();

  const products = JSON.parse(localStorage.getItem("products")) || [];
  const product = products.find((u) => u.id === id);

  if (!product) {
    return <h3 className="text-center mt-5">product Not Found</h3>;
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
                    className="profile-product-img img-fluid img-circle"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRklG796CJHkSHAgSHfh9X222QaS4SASkgF4w&s"
                    alt="User profile"
                  />
                  <h3 className="profile-productname mt-2">{product.name}</h3>
                  <p className="text-muted">{product.email}</p>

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
                  <h3 className="card-title">product Details</h3>
                </div>

                <div className="card-body">
                  <table className="table table-bordered">
                    <tbody>
                      <tr>
                        <th width="200">Name</th>
                        <td>{product.name}</td>
                      </tr>
                     
                      <tr>
                        <th>Mobile</th>
                        <td>{product.mobile}</td>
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
