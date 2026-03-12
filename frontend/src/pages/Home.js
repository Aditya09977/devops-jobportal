import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero-container">
      <h1 className="hero-title">Discover Your Dream Career</h1>
      <p className="hero-subtitle">
        Connect with top employers and find the perfect opportunity that matches your skills and aspirations. The next step in your career starts here.
      </p>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link to="/jobs" style={{ textDecoration: 'none' }}>
          <button style={{ padding: "15px 30px", fontSize: "1.1rem" }}>
            Browse Jobs
          </button>
        </Link>
        <Link to="/register" style={{ textDecoration: 'none' }}>
          <button
            style={{
              padding: "15px 30px",
              fontSize: "1.1rem",
              background: "transparent",
              color: "var(--primary)",
              border: "2px solid var(--primary)",
              boxShadow: "none",
            }}
          >
            Join Now
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
