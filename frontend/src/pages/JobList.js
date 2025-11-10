import React, { useEffect, useState } from "react";
import api from "../api";
import Swal from "sweetalert2";

function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/api/jobs");
        console.log("✅ Jobs fetched:", res.data);
        setJobs(res.data);
      } catch (err) {
        console.error("❌ Error fetching jobs:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to load job listings. Please try again later.",
        });
      }
    };
    fetchJobs();
  }, []);

  const handleApply = async (jobId, jobTitle) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "jobseeker") {
      Swal.fire({
        icon: "warning",
        title: "Access Denied",
        text: "Only job seekers can apply for jobs.",
      });
      return;
    }

    const { value: formValues } = await Swal.fire({
      title: `Apply for ${jobTitle}`,
      html: `
        <input type="text" id="name" class="swal2-input" placeholder="Your Name" value="${user.name}" readonly>
        <input type="email" id="email" class="swal2-input" placeholder="Your Email" value="${user.email}" readonly>
        <input type="file" id="resume" class="swal2-file">
      `,
      focusConfirm: false,
      confirmButtonText: "Submit Application",
      preConfirm: () => {
        const resume = document.getElementById("resume").files[0];
        if (!resume) {
          Swal.showValidationMessage("Please upload your resume file");
          return false;
        }
        return { resume };
      },
    });

    if (formValues) {
      const formData = new FormData();
      formData.append("resume", formValues.resume);
      formData.append("applicantId", user.id);

      try {
        const res = await api.post(`/api/applications/${jobId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        Swal.fire({
          icon: "success",
          title: "Application Submitted!",
          text: `You have successfully applied for "${jobTitle}"`,
        });
        console.log("✅ Application response:", res.data);
      } catch (err) {
        console.error("❌ Application error:", err.response?.data || err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text:
            err.response?.data?.message ||
            "Failed to apply for the job. Please try again.",
        });
      }
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "40px 0 120px" }}>
      <h2>Available Jobs</h2>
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
          <p>No jobs available right now.</p>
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
              <h3>{job.title}</h3>
              <p><strong>Company:</strong> {job.company}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Salary:</strong> ₹{job.salary?.toLocaleString()}</p>
              <p>{job.description}</p>
              <button
                onClick={() => handleApply(job._id, job.title)}
                style={{
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Apply Now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default JobList;
