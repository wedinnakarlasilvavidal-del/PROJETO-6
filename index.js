import TaskModel from './app/models/tasks.js';
import TaskView from './app/views/task/view.js';
import TaskController from './app/controllers/task/controller.js';

const model = new TaskModel();
const view = new TaskView();
const controller = new TaskController(model, view);

// Eventos

document.getElementById("task-form")
.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    controller.addTask(title, description);

    document.getElementById("task-form").reset();
});

document.getElementById("task-list")
.addEventListener("click", (e) => {

    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("complete-btn")) {
        controller.completeTask(id);
    }

    if (e.target.classList.contains("delete-btn")) {
        controller.removeTask(id);
    }
});