

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const schemeRoutes = require("./routes/schemeRoutes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/schemes", schemeRoutes);

// MongoDB Atlas Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });

// Home Route
app.get("/", (req, res) => {
  res.send("Forgotten Government Scheme Portal Backend is Running!");
});

// Test Route
app.get("/api/test", (req, res) => {
  res.json({
    message: "Backend is working successfully!"
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
