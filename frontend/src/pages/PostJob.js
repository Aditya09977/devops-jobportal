import React, { useState, useEffect } from "react";
import api from "../api";
import Swal from "sweetalert2";

function PostJob() {
  const [user, setUser] = useState(null);
  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    skills: "",
    jobType: "Full-time",
    description: "",
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    // ✅ Restrict job seekers
    if (storedUser?.role !== "employer") {
      Swal.fire({
        icon: "error",
        title: "Access Denied",
        text: "Only employers can post jobs.",
      });
      window.location.href = "/view-jobs"; // redirect to jobs
    }
  }, []);

  const handleChange = (e) => {
    setJobData({ ...jobData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/api/jobs", {
        ...jobData,
        createdBy: user?.id,
      });

      Swal.fire({
        icon: "success",
        title: "Job Posted!",
        text: "Your job has been successfully posted.",
      });

      setJobData({
        title: "",
        company: "",
        location: "",
        salary: "",
        experience: "",
        skills: "",
        jobType: "Full-time",
        description: "",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to post job. Please try again.",
      });
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "40px 0 120px" }}>
      <h2>Post a Job</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "500px",
          margin: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <input
          name="title"
          placeholder="Job Title"
          value={jobData.title}
          onChange={handleChange}
        />
        <input
          name="company"
          placeholder="Company"
          value={jobData.company}
          onChange={handleChange}
        />
        <input
          name="location"
          placeholder="Location"
          value={jobData.location}
          onChange={handleChange}
        />
        <input
          name="salary"
          placeholder="Salary (₹ per annum)"
          value={jobData.salary}
          onChange={handleChange}
        />
        <input
          name="experience"
          placeholder="Experience Required"
          value={jobData.experience}
          onChange={handleChange}
        />
        <input
          name="skills"
          placeholder="Skills Required"
          value={jobData.skills}
          onChange={handleChange}
        />
        <select
          name="jobType"
          value={jobData.jobType}
          onChange={handleChange}
        >
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
        </select>
        <textarea
          name="description"
          placeholder="Job Description"
          value={jobData.description}
          onChange={handleChange}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "10px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          🚀 Post Job
        </button>
      </form>
    </div>
  );
}

export default PostJob;
