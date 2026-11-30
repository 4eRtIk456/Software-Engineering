import {createTask} from './logic.js';
const tasks = [];
const byId = id => document.getElementById(id);
byId('form').addEventListener('submit', event => {
  event.preventDefault();
  const result = createTask(tasks, byId('title').value, byId('subject').value, byId('days').value);
  byId('error').textContent = result.error || '';
  if (result.error) return;
  const {title, subject, days, priority} = result.task;
  const li = document.createElement('li');
  const heading = document.createElement('strong'); heading.textContent = title;
  const detail = document.createElement('p'); detail.textContent = `${subject} · ${days} days remaining`;
  const badge = document.createElement('span'); badge.className = `priority ${priority}`; badge.textContent = priority;
  li.append(heading, detail, badge); byId('tasks').append(li);
  byId('total').textContent = tasks.length;
  byId('urgent').textContent = tasks.filter(t => t.priority === 'Urgent').length;
  byId('empty').hidden = true;
  event.target.reset();
});
