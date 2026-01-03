const express = require("express");
const router = express.Router();
const Problem = require("../models/Problem");

// CREATE
router.post("/", async (req, res) => {
    const problem = await Problem.create(req.body);
    res.json(problem);
});

// GET ALL
router.get("/", async (req, res) => {
    const problems = await Problem.find().sort({ timestamp: -1 });
    res.json(problems);
});

// UPDATE
router.patch("/:id", async (req, res) => {
    const updated = await Problem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
    await Problem.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;
