// Elementos do DOM
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const filterBtns = document.querySelectorAll('.filter-btn');
// Array para armazenar as tarefas
let tasks = [];
let currentFilter = 'all';
// Adicionar tarefa
function addTask() {
 const taskText = taskInput.value.trim();

 if (taskText === '') {
 alert('Por favor, digite uma tarefa!');
 return;
 }

 const task = {
 id: Date.now(),
 text: taskText,
 completed: false
 };

 tasks.push(task);
 taskInput.value = '';
 renderTasks();
}
// Renderizar tarefas
function renderTasks() {
 // Limpar lista
 taskList.innerHTML = '';

 // Filtrar tarefas
 let filteredTasks = tasks;
 if (currentFilter === 'pending') {
 filteredTasks = tasks.filter(task => !task.completed);
 } else if (currentFilter === 'completed') {
 filteredTasks = tasks.filter(task => task.completed);
 }

 // Adicionar tarefas à lista
 filteredTasks.forEach(task => {
 const li = document.createElement('li');
 li.className = 'task-item';
 if (task.completed) {
 li.classList.add('completed');
 }

 li.innerHTML = `
 <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} dataid="${task.id}">
 <span class="task-text">${task.text}</span>
 <button class="delete-btn" data-id="${task.id}">Excluir</button>
 `;

 taskList.appendChild(li);
 });

 // Atualizar contador
 updateTaskCount();
}
// Atualizar contador de tarefas
function updateTaskCount() {
 const totalTasks = tasks.length;
 const completedTasks = tasks.filter(task => task.completed).length;
 const pendingTasks = totalTasks - completedTasks;

 taskCount.textContent = `${pendingTasks} tarefa(s) pendente(s) de ${totalTasks} total`;
}
// Alternar estado de conclusão da tarefa
function toggleTask(id) {
 tasks = tasks.map(task => {
 if (task.id === id) {
 return { ...task, completed: !task.completed };
 }
 return task;
 });

 renderTasks();
}
// Excluir tarefa
function deleteTask(id) {
 tasks = tasks.filter(task => task.id !== id);
 renderTasks();
}
// Filtrar tarefas
function setFilter(filter) {
 currentFilter = filter;

 // Atualizar botões de filtro
 filterBtns.forEach(btn => {
 if (btn.dataset.filter === filter) {
 btn.classList.add('active');
 } else {
 btn.classList.remove('active');
 }
 });

 renderTasks();
}
// Event Listeners
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
 if (e.key === 'Enter') {
 addTask();
 }
});
taskList.addEventListener('click', (e) => {
 if (e.target.classList.contains('task-checkbox')) {
 const taskId = parseInt(e.target.dataset.id);
 toggleTask(taskId);
 }

 if (e.target.classList.contains('delete-btn')) {
 const taskId = parseInt(e.target.dataset.id);
 deleteTask(taskId);
 }
});
filterBtns.forEach(btn => {
 btn.addEventListener('click', () => {
 const filter = btn.dataset.filter;
 setFilter(filter);
 });
});
// Inicializar
renderTasks();