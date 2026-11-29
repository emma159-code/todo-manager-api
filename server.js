
const express = require("express");

const app = express();

app.use(express.json());

let tasks = [
    {
        id: 1,
        title: "Study React",
        description: "Practice components",
        completed: false
    },
    {
        id: 2,
        title: "Learn Node.js",
        description: "Understand Express",
        completed: false
    }
];

app.get("/", (req, res) => {
    res.send("Todo Manager API is running!");
});

app.get("/tasks", (req, res) => {
    res.json(tasks);
});


app.get("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.json(task);
});


app.post("/tasks", (req, res) => {

    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        description: req.body.description,
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});


app.put("/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.title = req.body.title;
    task.description = req.body.description;
    task.completed = req.body.completed;

    res.json(task);
});

app.patch("/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    Object.assign(task, req.body);

    res.json(task);
});


app.delete("/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(taskIndex, 1);

    res.json({
        message: "Task deleted successfully"
    });
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});
