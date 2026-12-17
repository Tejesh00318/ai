
const API_URL = "/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        const tasks = await response.json();

        document.getElementById("totalTasks").textContent = tasks.length;

        const completed = tasks.filter(task => task.completed).length;
        document.getElementById("completedTasks").textContent = completed;
        document.getElementById("pendingTasks").textContent =
            tasks.length - completed;

        if (tasks.length === 0) {
            taskList.textContent = "No tasks found. Create your first task!";
            return;
        }

        taskList.innerHTML = "";

        tasks.forEach(task => {
            const card = document.createElement("div");
            card.className = "task-card";

            const heading = document.createElement("h3");
            heading.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "";

            const status = document.createElement("p");
            status.textContent = task.completed ? "Completed" : "Pending";
            if (task.completed) status.className = "completed";

            const actions = document.createElement("div");
            actions.className = "task-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editTask(task));

            const completeButton = document.createElement("button");
            completeButton.textContent = task.completed
                ? "Mark Pending"
                : "Complete";
            completeButton.addEventListener("click", () =>
                updateTask(task, { completed: !task.completed })
            );

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", () =>
                deleteTask(task.id)
            );

            actions.append(editButton, completeButton, deleteButton);
            card.append(heading, description, status, actions);
            taskList.appendChild(card);
        });

    } catch (error) {
        taskList.textContent = error.message;
    }
}

taskForm.addEventListener("submit", async event => {
    event.preventDefault();

    const task = {
        title: document.getElementById("title").value.trim(),
        description: document.getElementById("description").value.trim(),
        completed: false
    };

    if (!task.title) return;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(task)
        });

        if (!response.ok) throw new Error("Task creation failed");

        taskForm.reset();
        showMessage("Task created successfully!");
        await loadTasks();

    } catch (error) {
        showMessage(error.message);
    }
});

async function updateTask(task, changes) {
    let updatedTask = { ...task, ...changes };

    if (changes.title === undefined) {
        // Keep existing title and description when changing status.
    }

    try {
        const response = await fetch(`${API_URL}/${task.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedTask)
        });

        if (!response.ok) throw new Error("Task update failed");

        showMessage("Task updated successfully!");
        await loadTasks();

    } catch (error) {
        showMessage(error.message);
    }
}

async function editTask(task) {
    const newTitle = prompt("Enter task title:", task.title);
    if (newTitle === null || !newTitle.trim()) return;

    const newDescription = prompt(
        "Enter task description:",
        task.description || ""
    );

    if (newDescription === null) return;

    await updateTask(task, {
        title: newTitle.trim(),
        description: newDescription.trim()
    });
}

async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Task deletion failed");

        showMessage("Task deleted successfully!");
        await loadTasks();

    } catch (error) {
        showMessage(error.message);
    }
}

function showMessage(text) {
    message.textContent = text;
}

loadTasks();
