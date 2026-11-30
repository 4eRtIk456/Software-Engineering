import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTask } from './logic.js';

const cases = [
  ['T01', 'Slides', 'Philosophy', '0', 'Urgent'],
  ['T02', 'Slides', 'Philosophy', '1', 'Urgent'],
  ['T03', 'Slides', 'Philosophy', '2', 'High'],
  ['T04', 'Slides', 'Philosophy', '3', 'High'],
  ['T05', 'Slides', 'Philosophy', '4', 'Medium'],
  ['T06', 'Slides', 'Philosophy', '7', 'Medium'],
  ['T07', 'Slides', 'Philosophy', '8', 'Low'],
  ['T08', 'Slides', 'Philosophy', '365', 'Low'],
  ['T09', 'Slides', 'Philosophy', '366', null],
  ['T10', 'Slides', 'Philosophy', '-1', null],
  ['T11', 'Slides', 'Philosophy', '2.5', null],
  ['T12', '   ', 'Philosophy', '2', null],
  ['T13', 'Slides', '', '2', null],
  ['T14', 'Slides', 'Philosophy', '', null],
  ['T15', '<b>Slides</b>', 'Philosophy', '2', 'High'],
  ['T16', 'a'.repeat(101), 'Philosophy', '2', null],
  ['T17', 'Slides', 'a'.repeat(51), '2', null],
  ['T18', '  Slides  ', ' Philosophy ', ' 2 ', 'High']
];

for (const [id, title, subject, days, expected] of cases) {
  test(id, () => {
    const tasks = [];
    const result = createTask(tasks, title, subject, days);

    if (expected) {
      assert.deepEqual(result.task, {
        title: title.trim(),
        subject: subject.trim(),
        days: Number(days),
        priority: expected
      });
      assert.equal(tasks.length, 1);
    } else {
      assert.ok(result.error);
      assert.equal(tasks.length, 0);
    }
  });
}

test('T20 title maximum length is accepted exactly', () => {
  const tasks = [];
  const title = 'a'.repeat(100);
  const result = createTask(tasks, title, 'Philosophy', '2');

  assert.equal(result.task.title.length, 100);
  assert.equal(tasks.length, 1);
});

test('T21 subject maximum length is accepted exactly', () => {
  const tasks = [];
  const subject = 'a'.repeat(50);
  const result = createTask(tasks, 'Slides', subject, '2');

  assert.equal(result.task.subject.length, 50);
  assert.equal(tasks.length, 1);
});

test('T22 minimum valid title and subject lengths are accepted', () => {
  const tasks = [];
  const result = createTask(tasks, 'A', 'B', '0');

  assert.equal(result.task.title, 'A');
  assert.equal(result.task.subject, 'B');
  assert.equal(result.task.priority, 'Urgent');
  assert.equal(tasks.length, 1);
});

test('T23 whitespace around maximum-length values is normalized', () => {
  const tasks = [];
  const title = `  ${'a'.repeat(100)}  `;
  const subject = `  ${'b'.repeat(50)}  `;
  const result = createTask(tasks, title, subject, '365');

  assert.equal(result.task.title, 'a'.repeat(100));
  assert.equal(result.task.subject, 'b'.repeat(50));
  assert.equal(result.task.priority, 'Low');
  assert.equal(tasks.length, 1);
});

test('T19 repeated submission and invalid operation', () => {
  const tasks = [];

  createTask(tasks, 'Slides', 'Philosophy', '2');
  createTask(tasks, 'Slides', 'Philosophy', '2');

  const before = structuredClone(tasks);
  assert.ok(createTask(tasks, '', 'Philosophy', '2').error);
  assert.deepEqual(tasks, before);
  assert.equal(tasks.length, 2);
});
