import './style.css';
import { filters } from './domain/tasks.js';
import { createTaskList } from './domain/taskList.js';
import { createTaskRepository } from './storage/taskRepository.js';
import { createTaskView } from './ui/taskView.js';

function start(repository) {
  const tasks = createTaskList(repository);
  let filterName = 'all';

  function refresh() {
    render(tasks.list(), filterName, filters[filterName]);
  }

  function change(operation) {
    try {
      operation();
    } catch {
      window.alert('No se pudo guardar el cambio. Inténtalo de nuevo.');
      return false;
    }
    refresh();
    return true;
  }

  const render = createTaskView({
    add(text) {
      if (text === '') {
        window.alert('Por favor escribe una tarea');
        return false;
      }
      return change(() => tasks.add(text));
    },
    toggle: id => change(() => tasks.toggle(id)),
    remove: id => change(() => tasks.remove(id)),
    filter(name) {
      filterName = name;
      refresh();
    },
  });
  refresh();
}

try {
  start(createTaskRepository(() => window.localStorage));
} catch {
  document.querySelector('#stats').textContent =
    'No se pudieron cargar las tareas guardadas. Revisa el almacenamiento y vuelve a cargar la página.';
  document.querySelectorAll('button, input').forEach(control => { control.disabled = true; });
}
