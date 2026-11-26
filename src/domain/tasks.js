export const filters = {
  all: () => true,
  active: task => !task.completed,
  completed: task => task.completed,
};

export function taskStats(tasks) {
  const completed = tasks.filter(filters.completed).length;
  return { total: tasks.length, completed, active: tasks.length - completed };
}
