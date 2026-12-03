import taskRepository from "../repositories/taskRepository.js";

const getAllTasks = () => taskRepository.getAllTasks();

const getTaskById = (id) => taskRepository.getTaskById(id);

const createTask = (task) => taskRepository.createTask(task);

export { getAllTasks, getTaskById, createTask };
