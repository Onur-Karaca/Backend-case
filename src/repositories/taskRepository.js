

const tasks = [];

const getAllTasks = () => tasks;

const createTask = (task) => {
    
    tasks.push(task);
    return task;
};

export { getAllTasks, createTask };