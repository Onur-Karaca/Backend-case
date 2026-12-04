import taskRepository from "../repositories/taskRepository.js";

const getAllTasks = () => taskRepository.getAllTasks();

const getTaskById = (id) => taskRepository.getTaskById(id);

const createTask = (task) => taskRepository.createTask(task);

const deleteTask = (id) => taskRepository.deleteTask(id);


const updateTask = (id, changes) => {

    if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
        return { error: "Gecersiz görev verisi" };
    }

    const allowedFields = ["title", "description", "priority", "city"];
    const fields = Object.keys(changes);

    if (fields.length === 0 || fields.some((field) => allowedFields.indexOf(field) === -1)) {
        return { error: "Gecersiz görev alanlari" };
    }

    if (fields.indexOf("priority") !== -1) {
        const priorities = ["low", "medium", "high"];

        if (priorities.indexOf(changes.priority) === -1) {
            return { error: "Gecersiz öncelik değeri" };
        }
    }

    return { task: taskRepository.updateTask(id, changes) };
};
    
export { getAllTasks, getTaskById, createTask, updateTask, deleteTask };

