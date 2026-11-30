const taskInput = document.getElementById('new_task')
const addTaskBtn = document.getElementById('add-button')
const tasksContainer = document.getElementById('taskList')
const completedCountEl = document.getElementById('num-plus')
const pendingCountEl = document.getElementById('num-minus')

// добавление новой задачи
addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim()
    
    if (!taskText) return
    
    createTask(taskText)
    taskInput.value = ''
    taskInput.focus()
});

// отрисовка новой задачи
function createTask(text) {
    const taskId = Date.now()
    
    const taskHTML = `
        <div class="task" data-id="${taskId}">
            <input type="checkbox" id="checkbox-${taskId}">
            <p class="text task-text-1">${text}</p>
            <button class="delete-button but"><span class="task-text">Delete</span></button>
            <button class="edit-button but"><span class="task-text">Edit</span></button>
        </div>
    `
    
    tasksContainer.insertAdjacentHTML('beforeend', taskHTML)
    updateCounters()
}

// зачёркивание текста
tasksContainer.addEventListener('change', (event) => {
    if (event.target.type !== 'checkbox') return;

    const taskRow = event.target.closest('.task');
    const taskTextEl = taskRow.querySelector('.task-text-1');
    
    taskTextEl.style.textDecoration = event.target.checked ? 'line-through' : 'none';
    updateCounters();
});

// кнопки Delete и Edit
tasksContainer.addEventListener('click', (event) => {
    const taskRow = event.target.closest('.task');
    if (!taskRow) return;

    const taskTextEl = taskRow.querySelector('.task-text-1');

    if (event.target.closest('.delete-button')) {
        taskRow.remove();
    } 
    else if (event.target.closest('.edit-button')) {
        const currentText = taskTextEl.textContent;
        const newText = prompt("Редактировать задачу:", currentText);
        
        if (newText !== null) {
            taskTextEl.textContent = newText.trim();
        }
    }
    
    updateCounters();
});

// счётчики
function updateCounters() {
    const checkboxes = document.querySelectorAll('#taskList input[type="checkbox"]');
    let completedCount = 0;
    let pendingCount = 0;

    checkboxes.forEach((checkbox) => {
        if (checkbox.checked) {
            completedCount++;
        } else {
            pendingCount++;
        }
    });

    completedCountEl.textContent = completedCount;
    pendingCountEl.textContent = pendingCount;
}