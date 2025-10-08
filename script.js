// TODO: Implement the addTask function
function addTask() {
    // 1. Отримати значення з поля вводу
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    
    // 2. Перевірка на порожнє поле
    if (taskText === '') {
        alert('Будь ласка, введіть завдання!');
        return;
    }
    
    // 3. Створити новий елемент списку (li)
    const li = document.createElement('li');
    
    // Створити контейнер для тексту завдання
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    taskSpan.className = 'task-text';
    
    // Створити контейнер для кнопок
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'button-container';
    
    // 4. Створити кнопку "Complete" для позначення як виконане
    const completeBtn = document.createElement('button');
    completeBtn.innerHTML = '✓';
    completeBtn.title = 'Позначити як виконане';
    completeBtn.onclick = function() {
        toggleComplete(taskSpan);
    };
    
    // Створити кнопку "Remove" для видалення завдання
    const removeBtn = document.createElement('button');
    removeBtn.innerHTML = '✕';
    removeBtn.className = 'remove-btn';
    removeBtn.title = 'Видалити завдання';
    removeBtn.onclick = function() {
        removeTask(li);
    };
    
    // Додати кнопки до контейнера
    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(removeBtn);
    
    // Додати текст та кнопки до елемента списку
    li.appendChild(taskSpan);
    li.appendChild(buttonContainer);
    
    // 5. Додати новий елемент до списку завдань
    const taskList = document.getElementById('taskList');
    taskList.appendChild(li);
    
    // 6. Очистити поле вводу
    taskInput.value = '';
    taskInput.focus();
}

// Функція для позначення завдання як виконаного/невиконаного
function toggleComplete(taskSpan) {
    taskSpan.classList.toggle('completed');
}

// Функція для видалення завдання
function removeTask(taskItem) {
    taskItem.remove();
}

// Додати можливість додавання завдання клавішею Enter
document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});