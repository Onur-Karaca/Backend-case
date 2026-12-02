import taskRepository from "../repositories/taskRepository.js";

const getAllTasks = () => taskRepository.getAllTasks();

const createTask = (task) => taskRepository.createTask(task);

export { getAllTasks, createTask };
