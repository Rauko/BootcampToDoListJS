'use strict';

const taskInput = document.querySelector('#taskInput');
const addButton = document.querySelector('#addButton');
const taskList = document.querySelector('#taskList');
const counter = document.querySelector('#counter');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateCounter() {
  let doneCount = 0;

  tasks.forEach(function (task) {
    if (task.done) {
      doneCount++;
    }
  });

  counter.textContent = 'Виконано ' + doneCount + ' з ' + tasks.length;
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach(function (task) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    const deleteButton = document.createElement('button');

    li.dataset.id = task.id;
    span.textContent = task.text;

    if (task.done) {
      span.classList.add('done');
    }

    deleteButton.textContent = 'x';

    li.appendChild(span);
    li.appendChild(deleteButton);
    taskList.appendChild(li);
  });

  updateCounter();
}

function addTask() {
  const text = taskInput.value.trim();

  if (text === '') {
    return;
  }

  const newTask = {
    id: Date.now(),
    text: text,
    done: false
  };

  tasks.push(newTask);
  taskInput.value = '';

  saveTasks();
  renderTasks();
}

addButton.addEventListener('click', function () {
  addTask();
});

taskInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    addTask();
  }
});

taskList.addEventListener('click', function (event) {
  const li = event.target.parentElement;

  if (event.target.tagName === 'BUTTON') {
    const id = Number(li.dataset.id);

    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });

    saveTasks();
    renderTasks();
  }

  if (event.target.tagName === 'SPAN') {
    const id = Number(li.dataset.id);

    tasks.forEach(function (task) {
      if (task.id === id) {
        task.done = !task.done;
      }
    });

    saveTasks();
    renderTasks();
  }
});

renderTasks();
