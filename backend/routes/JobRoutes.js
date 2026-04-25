const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const { protect } = require("../middleware/authMiddleware");


// 🔹 POST job (protected)
router.post("/", protect, async (req, res) => {
  try {
    const job = new Job({
      ...req.body,
      user: req.user.id
    });

    await job.save();
    res.json(job);

  } catch (error) {
    res.status(500).json({ message: "Error creating job" });
  }
});


// 🔹 GET all jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);

  } catch (error) {
    res.status(500).json({ message: "Error fetching jobs" });
  }
});

module.exports = router;