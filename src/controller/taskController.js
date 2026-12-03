import * as taskService from "../services/taskService.js";

const getAllTasks = (req, res) => {
    const tasks = taskService.getAllTasks();
    res.json(tasks);
};

const getTaskById = (req, res) => {
    const id = Number(req.params.id);
     
        if (!Number.isInteger(id) || id <=0) {
            return res.status(400).json({
                error: {
                    code: "INVALID_ID",
                    message: "geçersiz id"
                }
            })
        }

        const task = taskService.getTaskById(id);

        if (!task) {
        return res.status(404).json({
            error: {
            code: "TASK_NOT_FOUND",
            message: "id bulunamadi"
            }
        });
    }
    res.json(task);
};

const createTask = (req, res) => {
    const task = taskService.createTask(req.body);
    res.status(201).json(task);
};

export { getAllTasks, createTask, getTaskById };
