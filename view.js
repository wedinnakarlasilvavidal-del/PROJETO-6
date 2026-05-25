class TaskView {

    renderTasks(tasks) {
        const list = document.getElementById("task-list");

        list.innerHTML = "";

        tasks.forEach(task => {
            const li = document.createElement("li");

            li.innerHTML = `
                <strong>${task.title}</strong> - ${task.description}
                <br>
                Status: ${task.completed ? "Concluída" : "Pendente"}

                <button class="complete-btn" data-id="${task.id}">
                    Concluir
                </button>

                <button class="delete-btn" data-id="${task.id}">
                    Excluir
                </button>
            `;

            list.appendChild(li);
        });
    }
}

export default TaskView;