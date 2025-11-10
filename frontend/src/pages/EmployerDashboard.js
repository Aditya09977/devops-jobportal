import React, { useEffect, useState } from "react";
import api from "../api";
import Swal from "sweetalert2";

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    if (storedUser && storedUser.role === "employer") {
      fetchEmployerJobs(storedUser.id);
    }
  }, []);

  // ✅ Fetch jobs posted by employer
  const fetchEmployerJobs = async (employerId) => {
    try {
      const res = await api.get(`/api/jobs/employer/${employerId}`);
      setJobs(res.data.jobs || []);
    } catch (err) {
      console.error("Error fetching employer jobs", err);
    }
  };

  // ✅ Delete job function
  const handleDelete = async (jobId) => {
    const confirmDelete = await Swal.fire({
      title: "Are you sure?",
      text: "This job post will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    });

    if (confirmDelete.isConfirmed) {
      try {
        const res = await api.delete(`/api/jobs/${jobId}`, {
          data: { employerId: user?.id },
        });

        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: res.data.message,
          confirmButtonColor: "#007bff",
        });

        // Refresh jobs after delete
        setJobs((prev) => prev.filter((job) => job._id !== jobId));
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text:
            err.response?.data?.message || "Failed to delete job. Please try again.",
        });
      }
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "50px 0 120px" }}>
      <h2>Welcome, {user?.name?.toLowerCase()}</h2>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>

      <h3 style={{ marginTop: "30px" }}>Your Posted Jobs</h3>

      <div
        style={{
          maxWidth: "900px",
          margin: "30px auto",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}
      >
        {jobs.length === 0 ? (
          <p>No jobs posted yet.</p>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              style={{
                background: "#f9f9f9",
                padding: "25px 30px",
                borderRadius: "10px",
                textAlign: "left",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <h3>
                {job.title} — <span style={{ color: "#555" }}>{job.company}</span>
              </h3>
              <p>
                <strong>Applicants:</strong>{" "}
                {job.applicants ? job.applicants.length : 0}
              </p>

              {/* ✅ Show delete button for employer only */}
              {user?.role === "employer" && (
                <button
                  onClick={() => handleDelete(job._id)}
                  style={{
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    marginTop: "10px",
                  }}
                >
                  🗑 Delete Job
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
