export function createTaskList(repository) {
  let tasks = repository.load();
  let nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;

  function commit(nextTasks) {
    repository.save(nextTasks);
    tasks = nextTasks;
  }

  return {
    list: () => tasks.slice(),
    add(text) {
      if (!text) throw new Error('Por favor escribe una tarea');
      commit([...tasks, { id: nextId, text, completed: false, createdAt: new Date().toISOString() }]);
      nextId += 1;
    },
    toggle(id) {
      commit(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
    },
    remove(id) {
      commit(tasks.filter(task => task.id !== id));
    },
  };
}
