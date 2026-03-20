const express = require("express");
const app = express();

app.use(express.json());

let tasks = [];

// Home route
app.get("/", (req, res) => {
    res.send("API is running 🚀");
});

// Get tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// Add task
app.post("/tasks", (req, res) => {
    const task = req.body.task;
    tasks.push(task);
    res.json({ message: "Task added", tasks });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});