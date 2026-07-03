import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear logged-in user info
    localStorage.removeItem("loggedInUser"); // Adjust key if your login info stored differently
    // Optionally clear all localStorage:
    // localStorage.clear();
    toast.success("Logout Successfully!");
    // Redirect to login page
    navigate("/", { replace: true }); // "/" is your login page route
  },
 
  [navigate]);


  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <h3>Logging out...</h3>
    </div>
  );
}
