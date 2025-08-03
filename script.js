const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Load saved todos on page load
todos.forEach(todo => {
  addTodo(todo.text, todo.completed);
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text !== '') {
    addTodo(text);
    input.value = '';
  }
});

function addTodo(text, completed = false) {
  const li = document.createElement('li');
  li.textContent = text;

  if (completed) {
    li.classList.add('completed');
  }

  // Toggle completion
  li.addEventListener('click', function () {
    li.classList.toggle('completed');
    updateLocalStorage();
  });

  // Right-click to delete
  li.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    li.remove();
    updateLocalStorage();
  });

  list.appendChild(li);
  updateLocalStorage();
}

function updateLocalStorage() {
  const todos = [];
  list.querySelectorAll('li').forEach(li => {
    todos.push({
      text: li.textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('todos', JSON.stringify(todos));
}
