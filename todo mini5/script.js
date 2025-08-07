document.addEventListener('DOMContentLoaded', function() {
    const todoInput = document.getElementById('todoInput');
    const addTodoButton = document.getElementById('addTodoButton');
    const todoList = document.getElementById('todoList');
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    function addTodo() {
        const taskText = todoInput.value.trim();
        if (taskText === '') return;
        todos.push({ text: taskText, completed: false });
        saveTodos();
        renderTodoList();
        todoInput.value = '';
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function renderTodoList() {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const todoItem = document.createElement('li');
            todoItem.classList.add('todo-item');
            todoItem.innerHTML = `
                <input type="checkbox" data-index="${index}" ${todo.completed ? 'checked' : ''}>
                <span style="text-decoration: ${todo.completed ? 'line-through' : 'none'}">${todo.text}</span>
                <button class="delete-button" data-index="${index}">Delete</button>
            `;
            todoList.appendChild(todoItem);
        });
    }

    addTodoButton.addEventListener('click', addTodo);

    todoInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTodo();
        }
    });

    todoList.addEventListener('click', (event) => {
        if (event.target.tagName === 'INPUT') {
            const index = event.target.dataset.index;
            todos[index].completed = event.target.checked;
            saveTodos();
            renderTodoList();
        } else if (event.target.classList.contains('delete-button')) {
            const index = event.target.dataset.index;
            todos.splice(index, 1);
            saveTodos();
            renderTodoList();
        }
    });

    renderTodoList();
});