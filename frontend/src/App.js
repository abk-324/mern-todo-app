import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [dark, setDark] = useState(true);
  const [time, setTime] = useState("");

  // ⏰ Clock
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 📄 Fetch tasks
  const getTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  // ➕ Add
  const addTask = async () => {
    if (!task) return;
    await axios.post("http://localhost:5000/add", { text: task });
    setTask("");
    getTasks();
  };

  // ❌ Delete
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/delete/${id}`);
    getTasks();
  };

  // ✅ Toggle
  const toggleTask = async (id) => {
    await axios.put(`http://localhost:5000/toggle/${id}`);
    getTasks();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark
          ? "linear-gradient(135deg, #0f2027, #203a43, #2c5364)"
          : "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        color: dark ? "white" : "black",
        textAlign: "center",
        paddingTop: "40px",
        fontFamily: "Segoe UI"
      }}
    >
      {/* 🌙 Theme Toggle */}
      <button
        onClick={() => setDark(!dark)}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          padding: "8px 12px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer"
        }}
      >
        {dark ? "🌙 Dark" : "☀ Light"}
      </button>

      {/* ⏰ Clock */}
      <h2 style={{ fontSize: "28px" }}>{time}</h2>

      <h1>🚀 Smart To-Do Dashboard</h1>

      {/* Input */}
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task..."
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "10px",
          border: "none",
          outline: "none"
        }}
      />

      <button
        onClick={addTask}
        style={{
          marginLeft: "10px",
          padding: "10px 15px",
          backgroundColor: "#00c6ff",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer"
        }}
      >
        Add
      </button>

      <h3>Total Tasks: {tasks.length}</h3>

      {/* Task List */}
      <ul style={{ listStyle: "none", marginTop: "30px", padding: 0 }}>
        {tasks.length === 0 && <p>No tasks yet 😴</p>}

        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              margin: "15px auto",
              padding: "15px",
              width: "320px",
              borderRadius: "15px",
              background: dark
                ? "rgba(255,255,255,0.1)"
                : "rgba(0,0,0,0.05)",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              textDecoration: t.completed ? "line-through" : "none"
            }}
          >
            {t.text}

            <br />

            <button
              onClick={() => toggleTask(t.id)}
              style={{ margin: "5px" }}
            >
              ✅
            </button>

            <button
              onClick={() => deleteTask(t.id)}
              style={{ margin: "5px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
