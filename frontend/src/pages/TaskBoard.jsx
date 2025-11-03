import React, { useState, useEffect } from "react";
import AddTaskForm from "../components/AddTaskForm";
import TaskColumn from "../components/TaskColumn";
import { getTasks, addTask, updateTaskStatus, deleteTask } from "../services/api";
import "./TaskBoard.css";

const TaskBoard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const allTasks = await getTasks();
      setTasks(allTasks || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (task) => {
    try {
      await addTask(task);
      fetchTasks();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const handleMoveTask = async (id, newStatus) => {
    try {
      await updateTaskStatus(id, newStatus);
      fetchTasks();
    } catch (error) {
      console.error("Error updating task status:", error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // task groupings
  const todo = tasks.filter((t) => t.status === "not-started");
  const inProgress = tasks.filter((t) => t.status === "in-progress");
  const completed = tasks.filter((t) => t.status === "completed");

  // analytics
  const totalTasks = tasks.length;
  const completedTasks = completed.length;
  const progressPercentage = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="taskboard-container">
      <h1>Task Progress Dashboard</h1>

      <AddTaskForm onAdd={handleAddTask} />

      {/* Analytics Section */}
      <div className="analytics">
        <p><strong>Total Tasks:</strong> <span className="analytics-value">{totalTasks}</span></p>
        <p><strong>In Progress:</strong> <span className="analytics-value">{inProgress.length}</span></p>
        <p><strong>Completed:</strong> <span className="analytics-value">{completedTasks}</span></p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="progress-text">{progressPercentage}% Completed</p>
      </div>

      {/* Kanban Columns */}
      <div className="kanban-columns">
        <TaskColumn
          title="📝 To Do"
          tasks={todo}
          onMove={handleMoveTask}
          onDelete={handleDeleteTask}
        />
        <TaskColumn
          title="🚧 In Progress"
          tasks={inProgress}
          onMove={handleMoveTask}
          onDelete={handleDeleteTask}
        />
        <TaskColumn
          title="✅ Completed"
          tasks={completed}
          onMove={handleMoveTask}
          onDelete={handleDeleteTask}
        />
      </div>

      {loading && <p className="loading">Loading tasks...</p>}
    </div>
  );
};

export default TaskBoard;
