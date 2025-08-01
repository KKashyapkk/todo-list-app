let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        if (
            (currentFilter === 'completed' && !task.completed) ||
            (currentFilter === 'pending' && task.completed)
        ) return;

        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        const taskSpan = document.createElement('span');
        taskSpan.textContent = task.text;
        taskSpan.onclick = () => toggleComplete(index);

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.style.background = '#ffc107';
        editBtn.onclick = () => editTask(index);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteTask(index);

        li.appendChild(taskSpan);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (text === '') return;

    tasks.push({ text, completed: false });
    input.value = '';
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed  = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const li = document.getElementById('taskList').children[index];
    const task = tasks[index];

    const input = document.createElement('input');
    input.type = 'text';
    input.value = task.text;
    input.className = 'edit-input';

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save';
    saveBtn.style.background = '#17a2b8';
    saveBtn.onclick = () => {
        const newText = input.value.trim();
        if (newText) {
            tasks[index].text = newText;
            saveTasks();
            renderTasks();
        }
    };

    li.innerHTML = '';
    li.appendChild(input);
    li.appendChild(saveBtn);
}

function setFilter(filter) {
    currentFilter = filter;
    renderTasks();
}

//Render on Load
renderTasks();