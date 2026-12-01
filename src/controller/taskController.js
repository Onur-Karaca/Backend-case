import * as taskService from "../services/taskService.js";

const getAllTasks = (req, res) => {
    const tasks = taskService.getAllTasks();
    res.json(tasks);
};


const createTask = (req, res) => {
    const task = taskService.createTask(req.body);
    res.status(201).json(task);
};

export { getAllTasks, createTask };