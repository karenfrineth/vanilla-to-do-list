import { taskStats } from '../domain/tasks.js';

function actionButton(label, className, onClick) {
  const button = document.createElement('button');
  button.textContent = label;
  button.className = className;
  button.addEventListener('click', onClick);
  return button;
}

function taskRow(task, actions) {
  const row = document.createElement('div');
  row.className = task.completed ? 'task-item completed' : 'task-item';
  const label = document.createElement('span');
  label.textContent = task.text;
  const buttons = document.createElement('div');
  buttons.className = 'task-buttons';
  buttons.append(
    actionButton(task.completed ? 'Reactivar' : 'Completar', 'complete-btn', () => actions.toggle(task.id)),
    actionButton('Eliminar', 'delete-btn', () => actions.remove(task.id)),
  );
  row.append(label, buttons);
  return row;
}

export function createTaskView(actions) {
  const list = document.querySelector('#taskList');
  const stats = document.querySelector('#stats');
  const input = document.querySelector('#taskInput');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function submit() {
    if (actions.add(input.value)) input.value = '';
  }

  document.querySelector('#addBtn').addEventListener('click', submit);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') submit();
  });
  for (const button of filterButtons) {
    button.addEventListener('click', () => actions.filter(button.dataset.filter));
  }

  return function render(tasks, filterName, matches) {
    const rows = tasks.filter(matches).map(task => taskRow(task, actions));
    if (rows.length === 0) {
      const message = document.createElement('p');
      message.className = 'empty-list';
      message.textContent = 'No hay tareas para mostrar';
      rows.push(message);
    }
    list.replaceChildren(...rows);
    for (const button of filterButtons) {
      button.classList.toggle('active', button.dataset.filter === filterName);
    }
    const { total, completed, active } = taskStats(tasks);
    stats.textContent = `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
  };
}
