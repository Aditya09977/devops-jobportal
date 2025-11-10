import express from "express";
import Job from "../models/Job.js";
import User from "../models/User.js";

const router = express.Router();

/**
 * ✅ POST /api/jobs
 * Create a new job (Employer only)
 */
router.post("/", async (req, res) => {
  try {
    const { title, description, company, location, salary, createdBy } = req.body;

    if (!title || !description || !company || !location || !salary || !createdBy) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // ✅ Verify the user posting is an employer
    const employer = await User.findById(createdBy);
    if (!employer || employer.role !== "employer") {
      return res.status(403).json({ message: "Only employers can post jobs." });
    }

    const job = new Job({
      title,
      description,
      company,
      location,
      salary,
      createdBy,
    });

    await job.save();
    res.status(201).json({
      success: true,
      message: "Job posted successfully!",
      job,
    });
  } catch (error) {
    console.error("❌ Error posting job:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to post job.",
      error: error.message,
    });
  }
});

/**
 * ✅ GET /api/jobs
 * Fetch all jobs (Visible to everyone)
 */
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error("❌ Error fetching jobs:", error.message);
    res.status(500).json({ message: "Failed to fetch jobs", error: error.message });
  }
});

/**
 * ✅ GET /api/jobs/employer/:id
 * Fetch jobs posted by a specific employer
 */
router.get("/employer/:id", async (req, res) => {
  try {
    const jobs = await Job.find({ createdBy: req.params.id }).sort({ createdAt: -1 });
    res.status(200).json({ jobs });
  } catch (error) {
    console.error("❌ Error fetching employer jobs:", error.message);
    res.status(500).json({ message: "Failed to fetch employer jobs", error: error.message });
  }
});

/**
 * ✅ DELETE /api/jobs/:id
 * Delete job (Employer only)
 */
router.delete("/:id", async (req, res) => {
  try {
    const { employerId } = req.body;

    if (!employerId) {
      return res.status(400).json({ message: "Employer ID is required." });
    }

    const employer = await User.findById(employerId);
    if (!employer || employer.role !== "employer") {
      return res.status(403).json({ message: "Only employers can delete jobs." });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found." });
    }

    if (job.createdBy.toString() !== employerId) {
      return res.status(403).json({ message: "Not authorized to delete this job." });
    }

    await job.deleteOne();
    res.status(200).json({ success: true, message: "Job deleted successfully!" });
  } catch (error) {
    console.error("❌ Error deleting job:", error.message);
    res.status(500).json({ message: "Failed to delete job", error: error.message });
  }
});

export default router;
