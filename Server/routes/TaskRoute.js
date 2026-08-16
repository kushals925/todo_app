const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");

const router = express.Router();


// CREATE - POST /api/tasks
router.post("/", async (req, res) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    const task = await Task.create({
      title,
      description,
      isCompleted,
      dueDate
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({
      message: "Failed to create task",
      error: err.message
    });
  }
});


// READ ALL - GET /api/tasks
router.get("/", async (req, res) => {
  try {
    const { completed } = req.query;

    let filter = {};

    if (completed !== undefined) {
      filter.isCompleted = completed === "true";
    }

    const tasks = await Task.find(filter);

    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve tasks",
      error: err.message
    });
  }
});


// READ ONE - GET /api/tasks/:id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(task);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve task",
      error: err.message
    });
  }
});


// UPDATE - PUT /api/tasks/:id
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const { title, description, isCompleted, dueDate } = req.body;

    const task = await Task.findByIdAndUpdate(
      id,
      {
        title,
        description,
        isCompleted,
        dueDate
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(task);
  } catch (err) {
    res.status(400).json({
      message: "Failed to update task",
      error: err.message
    });
  }
});


// DELETE - DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete task",
      error: err.message
    });
  }
});


module.exports = router;