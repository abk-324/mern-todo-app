const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];

// Root
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// ➕ Add Task
app.post("/add", (req, res) => {
  const { text } = req.body;

  const newTask = {
    id: Date.now(),   // IMPORTANT: use id
    text,
    completed: false
  };

  tasks.push(newTask);
  res.json(newTask);
});

// 📄 Get Tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ❌ Delete Task
app.delete("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter(task => task.id !== id);

  res.json({ message: "Deleted" });
});

// ✅ Toggle Task
app.put("/toggle/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.map(task =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );

  res.json({ message: "Updated" });
});

// Start server
app.listen(5000, () => {
  console.log("🔥 Server running on port 5000");
});