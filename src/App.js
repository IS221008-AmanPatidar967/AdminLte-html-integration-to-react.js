import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./auth/Login";
import Logout from "./auth/Logout";
import Forgot from "./auth/Forgot";
import Register from "./auth/Register";
import Reset from "./auth/Reset";
import Dashboard from "./pages/Dashboard";
import AllUsers from "./pages/users/allusers";
import NewUser from "./pages/users/newuser";
import ViewUser from "./pages/users/ViewUser";
import EditUser from "./pages/users/EditUser";
import AddMaster from "./pages/masters/addmaster";
import AllMasters from "./pages/masters/allmasters";
import ViewMaster from "./pages/masters/ViewMaster";
import EditMaster from "./pages/masters/EditMaster";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />

      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset" element={<Reset />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Users */}
        <Route path="/users/all" element={<AllUsers />} />
        <Route path="/users/new" element={<NewUser />} />
        <Route path="/view-user/:id" element={<ViewUser />} />
        <Route path="/edit-user/:id" element={<EditUser />} />

        {/* Masters */}
        <Route path="/masters/all" element={<AllMasters />} />
        <Route path="/masters/add" element={<AddMaster />} />
        <Route path="/view-master/:id" element={<ViewMaster />} />
        <Route path="/edit-master/:id" element={<EditMaster />} />
      </Routes>
    </BrowserRouter>
  );
}
