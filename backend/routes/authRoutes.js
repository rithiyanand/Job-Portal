const express = require("express");
const router = express.Router();
const { register, login, getProfile } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const Application = require('../models/Application');

// ✅ FIX: Add missing User import
const User = require("../models/User");

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getProfile);

// APPLY JOB
router.post('/apply', protect, async (req, res) => {
    try {
        const applicationData = {
            ...req.body,
            userId: req.user.id
        };

        const application = new Application(applicationData);
        await application.save();
        res.status(201).json({ message: "Application submitted successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// UPDATE PROFILE
router.put('/update-profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id); 
        
        if (user) {
            user.name = req.body.name || user.name;
            user.stack = req.body.stack || user.stack;
            user.bio = req.body.bio || user.bio;
            user.github = req.body.github || user.github;

            const updatedUser = await user.save();
            res.json({ success: true, user: updatedUser });
        } else {
            res.status(404).json({ error: "User not found" });
        }
    } catch (error) {
        console.error("Update Route Error:", error); // 👈 helpful debug
        res.status(500).json({ error: "Server Error: Could not update profile" });
    }
});

// GET MY APPLIES
router.get('/my-applies', protect, async (req, res) => {
    try {
        const history = await Application.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;