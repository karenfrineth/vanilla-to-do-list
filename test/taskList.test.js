import test from 'node:test';
import assert from 'node:assert/strict';
import { createTaskList } from '../src/domain/taskList.js';
import { createTaskRepository } from '../src/storage/taskRepository.js';
import { filters, taskStats } from '../src/domain/tasks.js';

function memoryRepository() {
  let saved = [];
  return { load: () => structuredClone(saved), save: tasks => { saved = structuredClone(tasks); } };
}

function browserRepository() {
  const data = new Map();
  return createTaskRepository(() => ({
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  }));
}

for (const factory of [memoryRepository, browserRepository]) {
  test(`ciclo de tareas con ${factory.name}`, () => {
    const repository = factory();
    const list = createTaskList(repository);
    list.add('Primera');
    list.add('Segunda');
    list.toggle(2);
    assert.deepEqual(list.list().filter(filters.completed).map(task => task.text), ['Segunda']);
    assert.deepEqual(list.list().filter(filters.active).map(task => task.text), ['Primera']);
    assert.deepEqual(taskStats(list.list()), { total: 2, completed: 1, active: 1 });
    const restored = createTaskList(repository);
    restored.toggle(2);
    restored.remove(1);
    restored.add('Tercera');
    assert.deepEqual(restored.list().map(task => [task.id, task.completed]), [[2, false], [3, false]]);
  });
}

test('conserva el estado y el identificador si falla la escritura', () => {
  const repository = memoryRepository();
  const list = createTaskList(repository);
  const save = repository.save;
  repository.save = () => { throw new Error('Sin espacio'); };
  assert.throws(() => list.add('Pendiente'), /Sin espacio/);
  assert.deepEqual(list.list(), []);
  repository.save = save;
  list.add('Primer cambio guardado');
  assert.equal(list.list()[0].id, 1);
});

test('rechaza datos dañados sin escribir sobre ellos', () => {
  let writes = 0;
  const repo = createTaskRepository(() => ({
    getItem: () => '{"invalido":true}',
    setItem: () => { writes++; },
  }));
  assert.throws(() => createTaskList(repo), /Formato/);
  assert.equal(writes, 0);
});
