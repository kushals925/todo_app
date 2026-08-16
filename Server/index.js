const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const taskRoute = require("./routes/TaskRoute");

dotenv.config();

const app = express();


// Middleware
app.use(express.json());


// Routes
app.use("/api/tasks", taskRoute);


// Home route
app.get("/", (req, res) => {
  res.json({
    message: "To-Do List REST API is running"
  });
});


// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: "Internal Server Error"
  });
});


// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(process.env.PORT || 5000, () => {
      console.log(
        `Server running on port ${process.env.PORT || 5000}`
      );
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });