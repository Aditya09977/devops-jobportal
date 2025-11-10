import React, { useEffect, useState } from "react";
import api from "../api";
import Swal from "sweetalert2";

function JobSeekerDashboard() {
  const [applications, setApplications] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user && user.role === "jobseeker") {
      fetchApplications(user.id);
    }
  }, [user]);

  const fetchApplications = async (userId) => {
    try {
      const res = await api.get(`/api/applications/user/${userId}`);
      setApplications(res.data.applications || []);
    } catch (error) {
      console.error("Error fetching applications", error);
    }
  };

  const handleWithdraw = async (applicationId) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You are about to withdraw this application.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, withdraw",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      try {
        await api.delete(`/api/applications/${applicationId}`);
        Swal.fire({
          icon: "success",
          title: "Application Withdrawn",
          text: "You have successfully withdrawn your application.",
        });
        setApplications(applications.filter((a) => a._id !== applicationId));
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Could not withdraw application.",
        });
      }
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "40px 0 120px" }}>
      <h2>Welcome, {user?.name}</h2>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>

      <h3 style={{ marginTop: "30px" }}>Your Applications</h3>

      <div
        style={{
          maxWidth: "900px",
          margin: "30px auto",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}
      >
        {applications.length === 0 ? (
          <p>You haven’t applied to any jobs yet.</p>
        ) : (
          applications.map((app) => (
            <div
              key={app._id}
              style={{
                background: "#f9f9f9",
                padding: "25px 30px",
                borderRadius: "10px",
                textAlign: "left",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{app.job?.title}</h3>
              <p>
                <strong>Company:</strong> {app.job?.company}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                {app.status || "Application Submitted"}
              </p>

              <button
                onClick={() => handleWithdraw(app._id)}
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
                Withdraw
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default JobSeekerDashboard;
