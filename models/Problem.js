const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema({
    Name: String,
    Platform: String,
    Link: String,
    Difficulty: String,
    Topic: String,
    Status: String,
    Time: String,
    Approach: String,
    TimeComplexity: String,
    SpaceComplexity: String,
    Date: String,
    Notes: String,
    CompanyTags: String,
    Timestamp: Number
}, { timestamps: true });

module.exports = mongoose.model("Problem", problemSchema);
