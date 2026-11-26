const key = 'tasks';

function isTask(value) {
  return value && Number.isSafeInteger(value.id) && typeof value.text === 'string'
    && typeof value.completed === 'boolean';
}

export function createTaskRepository(getStorage) {
  return {
    load() {
      const raw = getStorage().getItem(key);
      if (raw === null) return [];
      const tasks = JSON.parse(raw);
      if (!Array.isArray(tasks) || !tasks.every(isTask)) {
        throw new Error('Formato de tareas no válido');
      }
      return tasks;
    },
    save(tasks) {
      getStorage().setItem(key, JSON.stringify(tasks));
    },
  };
}
