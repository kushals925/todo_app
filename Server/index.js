const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const taskRoute = require("./routes/TaskRoute");
const authRoute = require("./routes/AuthRoute");
const authMiddleware = require("./middleware/authMiddleware");

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/tasks", authMiddleware, taskRoute);
app.use("/api/auth", authRoute);

app.get("/", (req, res) => {
    res.json({
        message: "To-Do List REST API is running"
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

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
        console.error(
            "MongoDB connection failed:",
            err.message
        );
    });