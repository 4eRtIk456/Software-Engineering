import { test, expect } from '@playwright/test';

async function fillAndSubmit(page, title, subject, days) {
  await page.getByLabel('Task title').fill(title);
  await page.getByLabel('Subject').fill(subject);
  await page.getByLabel('Days until deadline').fill(days);
  await page.getByRole('button', { name: 'Add task +' }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('creates a task, updates counters, and resets the form', async ({ page }) => {
  await fillAndSubmit(page, 'Prepare slides', 'Philosophy', '2');

  await expect(page.locator('#tasks li')).toHaveCount(1);
  await expect(page.locator('#tasks li strong')).toHaveText('Prepare slides');
  await expect(page.locator('#tasks li p')).toHaveText('Philosophy · 2 days remaining');
  await expect(page.locator('#tasks li .priority')).toHaveText('High');
  await expect(page.locator('#total')).toHaveText('1');
  await expect(page.locator('#urgent')).toHaveText('0');
  await expect(page.getByLabel('Task title')).toHaveValue('');
  await expect(page.getByLabel('Subject')).toHaveValue('');
  await expect(page.getByLabel('Days until deadline')).toHaveValue('');
  await expect(page.locator('#empty')).toBeHidden();
});

test('appends repeated valid submissions and counts urgent tasks', async ({ page }) => {
  await fillAndSubmit(page, 'Slides', 'Philosophy', '2');
  await fillAndSubmit(page, 'Read chapter', 'History', '1');

  await expect(page.locator('#tasks li')).toHaveCount(2);
  await expect(page.locator('#total')).toHaveText('2');
  await expect(page.locator('#urgent')).toHaveText('1');
  await expect(page.locator('#tasks li .priority')).toHaveText(['High', 'Urgent']);
});

test('invalid submission preserves tasks and counters and clears the error after success', async ({ page }) => {
  await fillAndSubmit(page, 'Existing task', 'Philosophy', '8');
  await fillAndSubmit(page, '', 'History', '2');

  await expect(page.locator('#tasks li')).toHaveCount(1);
  await expect(page.locator('#total')).toHaveText('1');
  await expect(page.locator('#urgent')).toHaveText('0');
  await expect(page.locator('#error')).toHaveText('Title must contain 1–100 characters.');
  await expect(page.getByLabel('Task title')).toHaveAttribute('aria-invalid', 'true');

  await fillAndSubmit(page, 'Replacement task', 'History', '2');

  await expect(page.locator('#tasks li')).toHaveCount(2);
  await expect(page.locator('#total')).toHaveText('2');
  await expect(page.locator('#error')).toBeEmpty();
  await expect(page.getByLabel('Task title')).toHaveAttribute('aria-invalid', 'false');
  await expect(page.getByLabel('Subject')).toHaveAttribute('aria-invalid', 'false');
  await expect(page.getByLabel('Days until deadline')).toHaveAttribute('aria-invalid', 'false');
});

test('renders HTML-like input literally without creating injected elements or handlers', async ({ page }) => {
  const title = '<img src=x onerror="window.__injected=true">';
  const subject = '<b>Philosophy</b>';

  await fillAndSubmit(page, title, subject, '4');

  await expect(page.locator('#tasks li strong')).toHaveText(title);
  await expect(page.locator('#tasks li p')).toContainText(subject);
  await expect(page.locator('#tasks li img')).toHaveCount(0);
  await expect(page.locator('#tasks li b')).toHaveCount(0);
  const injected = await page.evaluate(() => window.__injected);
  expect(injected).toBeUndefined();
});

test('associates fields with guidance and the alert error region', async ({ page }) => {
  const fields = [
    page.getByLabel('Task title'),
    page.getByLabel('Subject'),
    page.getByLabel('Days until deadline')
  ];

  for (const field of fields) {
    await expect(field).toHaveAttribute('aria-describedby', /error/);
  }

  await expect(page.locator('#error')).toHaveAttribute('role', 'alert');

  await fillAndSubmit(page, 'Slides', 'Philosophy', '-1');
  await expect(page.locator('#error')).toHaveText('Deadline must be a whole number from 0 to 365.');
  await expect(page.getByLabel('Days until deadline')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('Task title')).toHaveAttribute('aria-invalid', 'false');
  await expect(page.getByLabel('Subject')).toHaveAttribute('aria-invalid', 'false');
});
