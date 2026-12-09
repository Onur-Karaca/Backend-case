import taskRepository from "../repositories/taskRepository.js";
import LogNotifier from "../notifiers/LogNotifier.js";
import EmailNotifier from "../notifiers/EmailNotifier.js";
import {getWeather}  from "./weatherService.js";  


const notifiers = [
    new LogNotifier(),
    new EmailNotifier()
];

const getAllTasks = (filters = {}) => {

    let tasks = taskRepository.getAllTasks();

    const status = filters.status;
    const priority = filters.priority;

    if (status !== undefined) {

        const statuses = ["pending", "completed"];

        if (statuses.indexOf(status) === -1) {
            return { error: "Gecersiz status" };
        }

        tasks = tasks.filter((task) => task.status === status);
    }

    if (priority !== undefined) {

        const priorities = ["low", "medium", "high"];

        if (priorities.indexOf(priority) === -1) {
            return { error: "Gecersiz priority" };
        }

        tasks = tasks.filter((task) => task.priority === priority);
    }

    return { tasks: tasks };
};

const getTaskById = (id) => taskRepository.getTaskById(id);

const createTask = (task) => {

    if (!task || typeof task !== "object" || Array.isArray(task)) {
        return Promise.resolve({
            error: "Gecersiz gorev verisi"
        });
    }

    const requiredFields = ["title", "description", "priority", "city"];

    if (requiredFields.some((field) =>
        typeof task[field] !== "string" || task[field].trim() === "")) {
        return Promise.resolve({
            error: "Gorev alanlari eksik veya gecersiz"
        });
    }

    const priorities = ["low", "medium", "high"];

    if (priorities.indexOf(task.priority) === -1) {
        return Promise.resolve({
            error: "Gecersiz priority"
        });
    }

    return getWeather(task.city).then((weather) => {

        const newTask = {
            title: task.title,
            description: task.description,
            priority: task.priority,
            city: task.city,
            status: "pending",
            weather: weather
        };

        return {
            task: taskRepository.createTask(newTask)
        };
    });
};

const deleteTask = (id) => taskRepository.deleteTask(id);

const updateTask = (id, changes) => {

    if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
        return { error: "Gecersiz gorev verisi" };
    }

    const allowedFields = ["title", "description", "priority", "city"];

    const fields = Object.keys(changes);

    if (fields.length === 0 || fields.some((field) => allowedFields.indexOf(field) === -1)) {
        return { error: "Gecersiz gorev alanlari" };
    }

    if (fields.some((field) =>
        typeof changes[field] !== "string" ||
        changes[field].trim() === "")) {
        return { error: "Gecersiz gorev degeri" };
    }

    if (fields.indexOf("priority") !== -1) {

        const priorities = ["low", "medium", "high"];

        if (priorities.indexOf(changes.priority) === -1) {
            return { error: "Gecersiz oncelik degeri" };
        }
    }

    return { task: taskRepository.updateTask(id, changes) };
};

const completeTask = (id) => {

    const task = taskRepository.getTaskById(id);

    if (!task) {
        return undefined;
    }

    if (task.status === "completed") {
        return task;
    }

    const completedTask = taskRepository.updateTask(id, {
        status: "completed"
    });

    notifiers.forEach((notifier) => {
        notifier.notify(completedTask);
    });

    return completedTask;
};

export {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    completeTask
};