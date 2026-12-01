import * as taskRepository from "../repositories/taskRepository.js";

const getAllTasks = () => taskRepository.getAllTasks();

const creatrTask =(task) => taskRepository.createTask(task);

export { getAllTasks , creatrTask };

