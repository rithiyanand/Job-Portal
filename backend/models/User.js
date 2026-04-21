const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "jobseeker" },
  stack: { type: String, default: "MERN Stack Developer" },
  bio: { type: String, default: "Building modern web applications." },
  github: { type: String, default: "" }
});

// ✅ FIX: Export the model
module.exports = mongoose.model("User", UserSchema);