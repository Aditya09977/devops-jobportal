import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">
        Home
      </Link>
      <Link to="/register" className="nav-link">
        Register
      </Link>
      <Link to="/login" className="nav-link">
        Login
      </Link>
      <Link to="/post-job" className="nav-link">
        Post Job
      </Link>
      <Link to="/jobs" className="nav-link">
        View Jobs
      </Link>

      {/* ✅ Show Dashboard based on role */}
      {user?.role === "employer" && (
        <Link to="/dashboard" className="nav-link">
          Dashboard
        </Link>
      )}

      {user?.role === "jobseeker" && (
        <Link to="/applications" className="nav-link">
          Dashboard
        </Link>
      )}

      {/* ✅ Show Logout only when logged in */}
      {user && (
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
