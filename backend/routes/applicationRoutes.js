import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import Job from "../models/Job.js";

const router = express.Router();

// ✅ Ensure resume upload directory exists
const uploadDir = "uploads/resumes";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + file.originalname;
    cb(null, unique);
  },
});

const upload = multer({ storage });

// ✅ POST /api/applications/:jobId/apply
router.post("/:jobId/apply", upload.single("resume"), async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Please upload a resume." });
    }

    const resumePath = `/uploads/resumes/${req.file.filename}`;
    const job = await Job.findById(req.params.jobId);

    if (!job) return res.status(404).json({ message: "Job not found." });

    // ✅ Add applicant
    job.applicants.push({ name, email, resume: resumePath });
    await job.save();

    res.status(200).json({
      success: true,
      message: "Application submitted successfully!",
    });
  } catch (error) {
    console.error("❌ Apply Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to apply for the job.",
      error: error.message,
    });
  }
});

export default router;
