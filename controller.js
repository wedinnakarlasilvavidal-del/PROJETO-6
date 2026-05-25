class TaskController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    addTask(title, description) {
        this.model.createTask(title, description);
        this.updateView();
    }

    completeTask(id) {
        this.model.toggleTask(id);
        this.updateView();
    }

    removeTask(id) {
        this.model.deleteTask(id);
        this.updateView();
    }

    updateView() {
        this.view.renderTasks(this.model.listTasks());
    }
}

export default TaskController;