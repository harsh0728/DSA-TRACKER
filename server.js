const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const path = require("path");
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve index.html

// Fallback for SPA
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

mongoose.connect(process.env.DB_URL)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/problems", require("./routes/problemRoutes"));

app.listen(3000, () => console.log("Server running on port 3000"));
