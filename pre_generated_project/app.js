// Core data model and utility functions for Todo app

// Todo class definition
class Todo {
  constructor(id, text, completed = false) {
    this.id = id;
    this.text = text;
    this.completed = completed;
  }
}

// Exported array to hold Todo instances
let todos = [];

// Key used for localStorage persistence
const STORAGE_KEY = "todoapp.todos";

/**
 * Load todos from localStorage, parse them, and populate the `todos` array.
 * Each plain object is converted back into a Todo instance.
 */
function loadTodos() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    todos = [];
    return;
  }
  try {
    const parsed = JSON.parse(data);
    // Ensure we have an array
    if (Array.isArray(parsed)) {
      todos = parsed.map(item => new Todo(item.id, item.text, item.completed));
    } else {
      todos = [];
    }
  } catch (e) {
    console.error('Failed to load todos from localStorage:', e);
    todos = [];
  }
}

/**
 * Save the current `todos` array to localStorage.
 */
function saveTodos() {
  try {
    const data = JSON.stringify(todos);
    localStorage.setItem(STORAGE_KEY, data);
  } catch (e) {
    console.error('Failed to save todos to localStorage:', e);
  }
}

// Current filter for displaying todos (all, active, completed)
let currentFilter = "all";

/**
 * Render the todo list UI based on the current filter and todo data.
 */
function renderTodos() {
  const ul = document.getElementById('todo-list');
  if (!ul) return; // Ensure the element exists
  // Clear existing list items
  ul.innerHTML = '';

  // Determine which todos are visible based on the current filter
  const visibleTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Create list items for each visible todo
  visibleTodos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = todo.id;
    if (todo.completed) li.classList.add('completed');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'toggle-checkbox';
    if (todo.completed) checkbox.checked = true;

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Edit';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    ul.appendChild(li);
  });

  // Update the remaining items count
  const itemsLeft = todos.filter(t => !t.completed).length;
  const itemsLeftSpan = document.getElementById('items-left');
  if (itemsLeftSpan) {
    itemsLeftSpan.textContent = itemsLeft;
  }
}

/**
 * Add a new todo with the given text.
 * Generates a unique id, creates a Todo instance, updates storage and UI.
 */
function addTodo(text) {
  const id = Date.now();
  const todo = new Todo(id, text);
  todos.push(todo);
  saveTodos();
  renderTodos();
}

/**
 * Edit an existing todo's text by id.
 */
function editTodo(id, newText) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.text = newText;
    saveTodos();
    renderTodos();
  }
}

/**
 * Delete a todo by id.
 */
function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  renderTodos();
}

/**
 * Toggle the completed state of a todo by id.
 */
function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    renderTodos();
  }
}

// Expose functions and data on the global window object for later use
window.todos = todos;
window.loadTodos = loadTodos;
window.saveTodos = saveTodos;
window.Todo = Todo;
window.renderTodos = renderTodos;
window.currentFilter = currentFilter;
// CRUD operations exposed globally
window.addTodo = addTodo;
window.editTodo = editTodo;
window.deleteTodo = deleteTodo;
window.toggleTodo = toggleTodo;

// Wire up DOM event listeners after the content is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initial load and render
  loadTodos();
  renderTodos();

  // Add new todo via button
  const addBtn = document.getElementById('add-btn');
  const newTodoInput = document.getElementById('new-todo');
  if (addBtn && newTodoInput) {
    addBtn.addEventListener('click', () => {
      const text = newTodoInput.value.trim();
      if (text) {
        addTodo(text);
        newTodoInput.value = '';
      }
    });
  }

  // Delegated listeners for todo list actions
  const todoList = document.getElementById('todo-list');
  if (todoList) {
    // Click events for edit and delete buttons
    todoList.addEventListener('click', (e) => {
      const target = e.target;
      const li = target.closest('li.todo-item');
      if (!li) return;
      const id = Number(li.dataset.id);
      if (target.classList.contains('delete-btn')) {
        deleteTodo(id);
      } else if (target.classList.contains('edit-btn')) {
        const currentText = li.querySelector('.todo-text').textContent;
        const newText = prompt('Edit todo:', currentText);
        if (newText !== null) {
          const trimmed = newText.trim();
          if (trimmed) editTodo(id, trimmed);
        }
      }
    });

    // Change events for toggle checkboxes
    todoList.addEventListener('change', (e) => {
      const target = e.target;
      if (target.classList.contains('toggle-checkbox')) {
        const li = target.closest('li.todo-item');
        if (!li) return;
        const id = Number(li.dataset.id);
        toggleTodo(id);
      }
    });
  }

  // Filter buttons handling
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      if (filter) {
        currentFilter = filter;
        // Update active styling
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTodos();
      }
    });
  });
});
