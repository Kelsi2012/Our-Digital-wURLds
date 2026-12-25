const { test, expect } = require('@playwright/test');

const appUrl = '/Our%20Digital%20wURLds%20%E2%80%94%20Your%20Web%20%26%20App%20Library%20(2).html';

test.beforeEach(async ({ page }) => {
  await page.goto(appUrl);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('loads the library and its default view', async ({ page }) => {
  await expect(page).toHaveTitle(/Our Digital wURLds/);
  await expect(page.getByRole('heading', { name: 'All Saved Websites & Apps' })).toBeVisible();
  await expect(page.getByPlaceholder('Search by keyword, name, URL, or category...')).toBeVisible();
});

test('creates a new list', async ({ page }) => {
  await page.getByRole('button', { name: 'Create new list' }).click();
  await page.getByLabel('List Name *', { exact: true }).fill('Test Collection');
  await page.getByLabel('Description').fill('Links used for automated testing');
  await page.getByRole('button', { name: 'Create List' }).click();

  await expect(page.getByRole('heading', { name: 'Test Collection', exact: true })).toBeVisible();
  await expect(page.getByText('Links used for automated testing')).toBeVisible();
});

test('adds a link and persists it after reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Link' }).click();
  await page.getByLabel('Name *', { exact: true }).fill('Example Test Site');
  await page.getByLabel('URL *', { exact: true }).fill('https://example.com/test');
  await page.getByLabel('Purpose (What it actually does)').fill('Automated browser test');
  await page.getByRole('button', { name: 'Save Link' }).click();

  await expect(page.getByText('Example Test Site', { exact: true }).first()).toBeVisible();
  await page.reload();
  await expect(page.getByText('Example Test Site', { exact: true }).first()).toBeVisible();
});
