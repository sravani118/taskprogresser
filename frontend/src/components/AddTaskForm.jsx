import React, { useState } from "react";
import "./AddTaskForm.css"; // import the CSS file

const AddTaskForm = ({ onAdd }) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "not-started",
    priority: "medium",
    dueDate: "",
  });

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(task);
    setTask({ title: "", description: "", status: "not-started", priority: "medium", dueDate: "" });
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="dueDate"
          value={task.dueDate}
          onChange={handleChange}
        />
      </div>

      <textarea
        name="description"
        placeholder="Task Description"
        value={task.description}
        onChange={handleChange}
        rows={3}
      />

      <div className="input-row">
        <select name="status" value={task.status} onChange={handleChange}>
          <option value="not-started">To-Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select name="priority" value={task.priority} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <button type="submit" className="add-btn">Add Task</button>
    </form>
  );
};

export default AddTaskForm;
