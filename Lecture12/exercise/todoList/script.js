document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
});

function addTodo() {
    const todoText = document.getElementById('newTodo').value.trim();
    if (todoText === '') return;

    const todo = {
        text: todoText,
        completed: false
    };

    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));

    renderTodos(todos);
    document.getElementById('newTodo').value = '';
}

function loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    renderTodos(todos);
}

function renderTodos(todos) {
    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '';

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = todo.completed ? 'completed' : '';
        li.textContent = todo.text;

        const completeButton = document.createElement('button');
        completeButton.textContent = 'Complete';
        completeButton.className = 'complete';
        completeButton.onclick = () => toggleComplete(index);

        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.className = 'remove';
        removeButton.onclick = () => removeTodo(index);

        li.appendChild(completeButton);
        li.appendChild(removeButton);
        todoList.appendChild(li);
    });
}

function toggleComplete(index) {
    const todos = JSON.parse(localStorage.getItem('todos'));
    todos[index].completed = !todos[index].completed;
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos(todos);
}

function removeTodo(index) {
    const todos = JSON.parse(localStorage.getItem('todos'));
    todos.splice(index, 1);
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos(todos);
}
