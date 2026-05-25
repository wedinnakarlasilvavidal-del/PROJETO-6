class Task {
    constructor(title, description) {
        this.id = Date.now();
        this.title = title;
        this.description = description;
        this.completed = false;
    }
}

class TaskModel {
    constructor() {
        this.tasks = [];
    }

    createTask(title, description) {
        const task = new Task(title, description);
        this.tasks.push(task);
    }

    listTasks() {
        return this.tasks;
    }

    toggleTask(id) {
        this.tasks = this.tasks.map(task => {
            if (task.id === id) {
                task.completed = !task.completed;
            }
            return task;
        });
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }
}
