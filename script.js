document.addEventListener('DOMContentLoaded', loadTasks);

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', addTask);
taskList.addEventListener('keydown', enter())

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;
    const task = { text: taskText, completed: false };
    saveTask(task);
    renderTask(task);
    taskInput.value = '';
}

function renderTask(task) {
    const li = document.createElement('li');
    li.innerHTML = `
        <input type="checkbox" ${task.completed ? 'checked' : ''}>
        <span>${task.text}</span>
        <button class="delete">Delete</button>
    `;
    if (task.completed) li.classList.add('completed');
    taskList.appendChild(li);
    li.querySelector('input[type="checkbox"]').addEventListener('change', () => toggleComplete(task));
    li.querySelector('.delete').addEventListener('click', () => deleteTask(task));
}

function toggleComplete(task) {
    task.completed = !task.completed;
    updateTasks();
    loadTasks();
}

function enter() {
    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
}


function deleteTask(task) {
    const tasks = getTasks();
    const index = tasks.findIndex(t => t.text === task.text);
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    loadTasks();
}

function saveTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasks() {
    return JSON.parse(localStorage.getItem('tasks')) || [];
}

function loadTasks() {
    taskList.innerHTML = '';
    const tasks = getTasks();
    tasks.forEach(renderTask);
}

function updateTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        const checkbox = li.querySelector('input[type="checkbox"]');
        const span = li.querySelector('span');
        tasks.push({ text: span.textContent, completed: checkbox.checked });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}