import React from "react";
import "./TaskCard.css";

const TaskCard = ({ task, onDelete, onMove }) => {
  const { _id, title, description, priority, status, dueDate } = task;

  const formattedDate = dueDate ? new Date(dueDate).toLocaleDateString() : null;

  // Soft pastel colors for priority
  const priorityColor =
    priority === "high" ? "#fca5a5" : // soft red
    priority === "medium" ? "#fcd34d" : // soft yellow
    "#86efac"; // soft green

  return (
    <div
      className="task-card"
      style={{ borderLeft: `6px solid ${priorityColor}` }}
    >
      <div className="task-info">
        <div>
          <h3 className="task-title">{title}</h3>
          <p className="task-desc">{description}</p>
          <div className="task-meta">
            <span
              className="task-priority"
              style={{ backgroundColor: priorityColor }}
            >
              {priority.toUpperCase()}
            </span>
            {formattedDate && (
              <span className="task-date">Due: {formattedDate}</span>
            )}
          </div>
        </div>
        <button className="delete-btn" onClick={() => onDelete(_id)}>
          🗑️
        </button>
      </div>

      <div className="task-buttons">
        {status !== "not-started" && (
          <button onClick={() => onMove(_id, "not-started")} className="btn todo-btn">
            To Do
          </button>
        )}
        {status !== "in-progress" && (
          <button onClick={() => onMove(_id, "in-progress")} className="btn progress-btn">
            In Progress
          </button>
        )}
        {status !== "completed" && (
          <button onClick={() => onMove(_id, "completed")} className="btn completed-btn">
            Completed
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
