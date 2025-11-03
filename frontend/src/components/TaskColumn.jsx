import React from "react";
import TaskCard from "./TaskCard";
import "./TaskColumn.css";

const TaskColumn = ({ title, tasks, onMove, onDelete }) => {
  return (
    <div className="task-column">
      <h2 className="column-title">{title}</h2>
      {tasks.length === 0 ? (
        <p className="empty-text">No tasks</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onDelete={onDelete}
            onMove={onMove}
          />
        ))
      )}
    </div>
  );
};

export default TaskColumn;
