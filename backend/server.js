const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// 1. Correct Imports
const authRoutes = require("./routes/authRoutes");
// Use curly braces {} to get the specific "protect" function
const { protect } = require("./middleware/authMiddleware"); 

app.use("/api/auth", authRoutes);

const jobRoutes = require("./routes/jobRoutes"); // ✅ ADD THIS

app.use("/api/jobs", jobRoutes); // ✅ ADD THIS



// 2. MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))

  
  .catch(err => console.log("DB Error:", err));


// 3. Protected Route (Fixed the middleware variable)
app.get("/api/profile", protect, (req, res) => {
  res.json({
    msg: "Welcome to protected route 🎉",
    user: req.user
  });
});





app.get("/", (req, res) => {
  res.send("Backend + DB connected 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});