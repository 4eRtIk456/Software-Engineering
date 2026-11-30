import { test, expect } from '@playwright/test';

async function submit(page, title, subject, days) {
  await page.getByLabel('Task title').fill(title);
  await page.getByLabel('Subject').fill(subject);
  await page.getByLabel('Days until deadline').fill(days);
  await page.getByRole('button', { name: 'Add task +' }).click();
}

async function snapshot(page) {
  return {
    taskCount: await page.locator('#tasks li').count(),
    total: await page.locator('#total').textContent(),
    urgent: await page.locator('#urgent').textContent(),
    emptyHidden: await page.locator('#empty').evaluate((element) => element.hidden)
  };
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

const priorityCases = [
  ['CT01', '0', 'Urgent'],
  ['CT02', '1', 'Urgent'],
  ['CT03', '2', 'High'],
  ['CT04', '3', 'High'],
  ['CT05', '4', 'Medium'],
  ['CT06', '7', 'Medium'],
  ['CT07', '8', 'Low'],
  ['CT08', '365', 'Low']
];

for (const [id, days, priority] of priorityCases) {
  test(`${id}: deadline ${days} creates a ${priority} task`, async ({ page }) => {
    await submit(page, 'Common task', 'Common subject', days);

    await expect(page.locator('#tasks li')).toHaveCount(1);
    await expect(page.locator('#tasks li .priority')).toHaveText(priority);
    await expect(page.locator('#total')).toHaveText('1');
  });
}

const invalidCases = [
  ['CT09', '366', 'Common task', 'Common subject'],
  ['CT10', '-1', 'Common task', 'Common subject'],
  ['CT11', '2.5', 'Common task', 'Common subject'],
  ['CT12', 'abc', 'Common task', 'Common subject'],
  ['CT13', '2', '', 'Common subject'],
  ['CT14', '2', 'Common task', ''],
  ['CT15', '2', 'a'.repeat(101), 'Common subject'],
  ['CT16', '2', 'Common task', 'a'.repeat(51)]
];

for (const [id, days, title, subject] of invalidCases) {
  test(`${id}: invalid submission preserves task list and counters`, async ({ page }) => {
    await submit(page, 'Existing task', 'Existing subject', '8');
    const before = await snapshot(page);

    await submit(page, title, subject, days);
    const after = await snapshot(page);

    expect(after).toEqual(before);
    await expect(page.locator('#error')).not.toBeEmpty();
  });
}

test('CT17: title length 100 and subject length 50 succeed', async ({ page }) => {
  await submit(page, 'a'.repeat(100), 'b'.repeat(50), '365');

  await expect(page.locator('#tasks li')).toHaveCount(1);
  await expect(page.locator('#tasks li strong')).toHaveText('a'.repeat(100));
  await expect(page.locator('#tasks li p')).toContainText('b'.repeat(50));
  await expect(page.locator('#tasks li .priority')).toHaveText('Low');
  await expect(page.locator('#total')).toHaveText('1');
});

test('CT18: repeated identical valid submissions append two tasks', async ({ page }) => {
  await submit(page, 'Repeated task', 'Repeated subject', '3');
  await submit(page, 'Repeated task', 'Repeated subject', '3');

  await expect(page.locator('#tasks li')).toHaveCount(2);
  await expect(page.locator('#tasks li strong')).toHaveText(['Repeated task', 'Repeated task']);
  await expect(page.locator('#total')).toHaveText('2');
  await expect(page.locator('#urgent')).toHaveText('0');
});

test('CT19: HTML-like input is displayed literally without injection', async ({ page }) => {
  const title = '<img src=x onerror="window.__injected=true">';
  const subject = '<b>Common subject</b>';

  await submit(page, title, subject, '4');

  await expect(page.locator('#tasks li strong')).toHaveText(title);
  await expect(page.locator('#tasks li p')).toContainText(subject);
  await expect(page.locator('#tasks li img')).toHaveCount(0);
  await expect(page.locator('#tasks li b')).toHaveCount(0);
  expect(await page.evaluate(() => window.__injected)).toBeUndefined();
});
