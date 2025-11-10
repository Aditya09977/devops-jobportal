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
    <nav
      style={{
        backgroundColor: "#007bff",
        color: "white",
        padding: "15px 0",
        textAlign: "center",
      }}
    >
      <Link to="/" style={navLink}>
        Home
      </Link>
      <Link to="/register" style={navLink}>
        Register
      </Link>
      <Link to="/login" style={navLink}>
        Login
      </Link>
      <Link to="/post-job" style={navLink}>
        Post Job
      </Link>
      <Link to="/jobs" style={navLink}>
        View Jobs
      </Link>

      {/* ✅ Show Dashboard based on role */}
      {user?.role === "employer" && (
        <Link to="/dashboard" style={navLink}>
          Dashboard
        </Link>
      )}

      {user?.role === "jobseeker" && (
        <Link to="/applications" style={navLink}>
          Dashboard
        </Link>
      )}

      {/* ✅ Show Logout only when logged in */}
      {user && (
        <button
          onClick={handleLogout}
          style={{
            marginLeft: "20px",
            background: "transparent",
            color: "white",
            border: "1px solid white",
            borderRadius: "5px",
            padding: "6px 10px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      )}
    </nav>
  );
}

const navLink = {
  color: "white",
  margin: "0 10px",
  textDecoration: "none",
  fontWeight: "bold",
};

export default Navbar;
