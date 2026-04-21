const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    role: String,
    company: String,
    fullName: String,
    email: String,
    // ... your other fields
}, { timestamps: true }); // Adding timestamps gives you 'createdAt' automatically

module.exports = mongoose.model('Application', ApplicationSchema);