
class TaskRepository {

    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    getAllTasks() {
        return this.tasks;
    }

        getTaskById(id) {
            return this.tasks.find((task) => task.id === id);
         }

    createTask(task) {

        const newTask = Object.assign({}, task, {
            id: this.nextId
        });

        this.nextId++;

        this.tasks.push(newTask);

        return newTask;
    }

    updateTask(id, changes) {
    const task = this.getTaskById(id);
    if (!task) {
        return undefined;
    }
     Object.assign(task, changes);
     return task;

    }
    deleteTask(id) {
        const index = this.tasks.findIndex((task) => task.id === id);
        if (index === -1) {
            return false;
        }
        this.tasks.splice(index, 1);
        return true;
    }
}


const taskRepository = new TaskRepository();

export default taskRepository;

