import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  // FETCH ALL TASKS
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/task");
      setTasks(res.data);
    } catch (err) {
      console.log("Error fetching tasks", err);
    }
  };

  useEffect(() => {
    fetchTasks();
    const interval = setInterval(() => {
    fetchTasks();
  }, 3000);

  return () => clearInterval(interval);
  }, []);

  // ADD TASK
  const addTask = async (task) => {
    try {
      const res = await axios.post("http://localhost:3000/api/task", task);
      setTasks((prev) => [...prev, res.data]);
    } catch (err) {
      console.log("Error adding task", err);
    }
  };

  // UPDATE STATUS
  const updateTaskStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:3000/api/task/${id}`, { status });

      setTasks((prev) =>
        prev.map((t) => (t._id === id ? { ...t, status } : t))
      );
    } catch (err) {
      console.log("Error updating task", err);
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/task/${id}`);

      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.log("Error deleting task", err);
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTaskStatus,
        deleteTask,
        fetchTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
