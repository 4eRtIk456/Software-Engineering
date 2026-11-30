export function validate(title, subject, days) {
  title = title.trim();
  subject = subject.trim();
  days = days.trim();

  if (!title || title.length > 100) {
    return {
      error: 'Title must contain 1–100 characters.',
      field: 'title'
    };
  }

  if (!subject || subject.length > 50) {
    return {
      error: 'Subject must contain 1–50 characters.',
      field: 'subject'
    };
  }

  if (!/^\d+$/.test(days) || Number(days) > 365) {
    return {
      error: 'Deadline must be a whole number from 0 to 365.',
      field: 'days'
    };
  }

  return {title, subject, days: Number(days)};
}

export function priority(days) {
  return days <= 1 ? 'Urgent'
    : days <= 3 ? 'High'
      : days <= 7 ? 'Medium'
        : 'Low';
}

export function createTask(tasks, title, subject, days) {
  const result = validate(title, subject, days);

  if (result.error) {
    return result;
  }

  const task = { ...result, priority: priority(result.days) };
  tasks.push(task);
  return { task };
}
