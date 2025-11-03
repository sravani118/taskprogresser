const Task = require("../models/taskModel");

// Get tasks grouped by status
const getTasksByStatus = async (req, res) => {
  try {
    const todo = await Task.find({ status: "not-started" }).sort({ createdAt: -1 });
    const inProgress = await Task.find({ status: "in-progress" }).sort({ createdAt: -1 });
    const completed = await Task.find({ status: "completed" }).sort({ createdAt: -1 });

    res.status(200).json({ todo, inProgress, completed });
  } catch (err) {
    console.error("❌ Error fetching tasks:", err);
    res.status(500).json({ message: "Server error fetching tasks" });
  }
};

// Create a new task
const createTask = async (req, res) => {
  try {
    console.log("📥 Incoming request body:", req.body);
    const task = await Task.create(req.body);
    res.status(201).json({ status: "success", data: { task } });
  } catch (err) {
    console.error("❌ Error creating task:", err);
    res.status(400).json({ status: "error", message: "Error creating task" });
  }
};

// Get all tasks (flat list)
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (err) {
    console.error("❌ Error fetching tasks:", err);
    res.status(500).json({ message: "Error fetching tasks" });
  }
};

// Get single task by ID
const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ status: "fail", message: "Task not found" });
    res.status(200).json({ status: "success", data: { task } });
  } catch (err) {
    res.status(500).json({ status: "error", message: "Error fetching task" });
  }
};

// Update a task
const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ status: "fail", message: "Task not found" });
    res.status(200).json({ status: "success", data: { task } });
  } catch (err) {
    res.status(500).json({ status: "error", message: "Error updating task" });
  }
};

// Update only task status
const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["not-started", "in-progress", "completed"].includes(status)) {
      return res.status(400).json({ status: "fail", message: "Invalid status" });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!task) return res.status(404).json({ status: "fail", message: "Task not found" });
    res.status(200).json({ status: "success", data: { task } });
  } catch (err) {
    res.status(500).json({ status: "error", message: "Error updating status" });
  }
};

// Delete task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ status: "fail", message: "Task not found" });
    res.status(204).json({ status: "success", data: null });
  } catch (err) {
    res.status(500).json({ status: "error", message: "Error deleting task" });
  }
};

module.exports = {
  getTasksByStatus,
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
