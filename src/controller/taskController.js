import * as taskService from "../services/taskService.js";

const getAllTasks = (req, res) => {

    const result = taskService.getAllTasks(req.query);

    if (result.error) {
        return res.status(400).json({
            error: {
                code: "INVALID_FILTER",
                message: result.error
            }
        });
    }

    res.json(result.tasks);
};

const getTaskById = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: {
                code: "INVALID_ID",
                message: "Geçersiz id"
            }
        });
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

        return taskService.createTask(req.body)

        .then((result) => {

            if (result.error){
                return res.status(400).json({
                    error: {
                        code: "INVALID_TASK_DATA",
                        message: result.error
                    }
                });
            }

            return res.status(201).json(result.task);
        })
        .catch((error) => {

            console.error(error);

            return res.status(500).json({
                error: {
                code: "INTERNAL_SERVER_ERROR",
                message: "Beklenmeyen sunucu hatasi"
                }
            });
        });    
    } 
const updateTask = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: {
                code: "INVALID_ID",
                message: "Geçersiz id"
            }
        });
    }

    const result = taskService.updateTask(id, req.body);

    if (result.error) {
        return res.status(400).json({
            error: {
                code: "INVALID_TASK_DATA",
                message: result.error
            }
        });
    }

    if (!result.task) {
        return res.status(404).json({
            error: {
                code: "TASK_NOT_FOUND",
                message: "Görev bulunamadi"
            }
        });
    }

    res.json(result.task);
};

const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: {
                code: "INVALID_ID",
                message: "Gecersiz ID"
            }
        });
    }

    const result = taskService.deleteTask(id);

    if (!result) {
        return res.status(404).json({
            error: {
                code: "TASK_NOT_FOUND",
                message: "Gorev bulunamadi"
            }
        });
    }

    res.status(204).send();
};

const completeTask = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: {
                code: "INVALID_ID",
                message: "Gecersiz ID"
            }
        });
    }

    const task = taskService.completeTask(id);

    if (!task) {
        return res.status(404).json({
            error: {
                code: "TASK_NOT_FOUND",
                message: "Gorev bulunamadi"
            }
        });
    }

    res.json(task);
};

export {
    getAllTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask,
    completeTask
};