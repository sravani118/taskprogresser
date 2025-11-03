const BASE_URL = "http://localhost:5000/api/tasks";

// Fetch all tasks (flattened)
export const getTasks = async () => {
  try {
    const res = await fetch(`${BASE_URL}/by-status`);
    const data = await res.json();

    // Combine tasks from all statuses into a single array
    const allTasks = [...(data.todo || []), ...(data.inProgress || []), ...(data.completed || [])];
    return allTasks;
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error;
  }
};

// Add a new task
export const addTask = async (task) => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error adding task:", error);
    throw error;
  }
};

// Update task status
export const updateTaskStatus = async (id, status) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error updating task status:", error);
    throw error;
  }
};

// Delete task
export const deleteTask = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    return res.ok;
  } catch (error) {
    console.error("Error deleting task:", error);
    throw error;
  }
};
