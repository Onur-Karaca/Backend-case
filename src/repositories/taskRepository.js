
class TaskRepository {

    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    getAllTasks() {
        return this.tasks;
    }

    createTask(task) {

        const newTask = Object.assign({}, task, {
            id: this.nextId
        });

        this.nextId++;

        this.tasks.push(newTask);

        return newTask;
    }
}

const taskRepository = new TaskRepository();

export default taskRepository;