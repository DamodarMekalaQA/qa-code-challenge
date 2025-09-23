import { expect } from '@playwright/test';
import { test } from '../fixtures/test-fixtures';
import { changePageSizeUp, changePageSizeDown } from '../utils/pageSizeHelpers';

test('Unchecking Types hides the Types section', async ({ settingsPage, listPage, page }) => {
  const headers = await settingsPage.uncheckAndOpenDetail(0, listPage);

  console.log('Checking that "Types" section is not present...');
  const typeHeaders = await page.locator('article.detail h2')
    .filter({ hasText: /types/i })
    .allInnerTexts();
  console.log(' Matching type headers:', typeHeaders);
  if (typeHeaders.length > 0) {
    console.warn('"Types" header is still visible!');
  }
  expect(typeHeaders.length).toBe(0);
});

test('Unchecking Abilities hides the Abilities section', async ({ settingsPage, listPage, page }) => {
  const headers = await settingsPage.uncheckAndOpenDetail(1, listPage);

  console.log('Checking that "Abilities" section is not present...');
  const abilityHeaders = await page.locator('article.detail h2')
    .filter({ hasText: /abilities/i })
    .allInnerTexts();
  console.log('Matching ability headers:', abilityHeaders);
  if (abilityHeaders.length > 0) {
    console.warn('"Abilities" header is still visible!');
  }
  expect(abilityHeaders.length).toBe(0);
});

test('Unchecking Height & Weight hides the section', async ({ settingsPage, listPage, page }) => {
  const headers = await settingsPage.uncheckAndOpenDetail(2, listPage);

  console.log('Checking that "Height & Weight" section is not present...');
  const hwHeaders = await page.locator('article.detail h2')
    .filter({ hasText: /height\s*&?\s*weight/i })
    .allInnerTexts();
  console.log('Matching height & weight headers:', hwHeaders);
  if (hwHeaders.length > 0) {
    console.warn('"Height & Weight" header is still visible!');
  }
  expect(hwHeaders.length).toBe(0);
});

test('Unchecking Base Stats hides the section', async ({ settingsPage, listPage, page }) => {
  const headers = await settingsPage.uncheckAndOpenDetail(3, listPage);

  console.log('Checking that "Base Stats" section is not present...');
  const statHeaders = await page.locator('article.detail h2')
    .filter({ hasText: /base\s*stats/i })
    .allInnerTexts();
  console.log('📋 Matching stats headers:', statHeaders);
  if (statHeaders.length > 0) {
    console.warn('"Base Stats" header is still visible!');
  }
  expect(statHeaders.length).toBe(0);
});

test('Unchecking Description hides the section', async ({ settingsPage, listPage, page }) => {
  const headers = await settingsPage.uncheckAndOpenDetail(4, listPage);

  console.log('Checking that "Description" section is not present...');
  const descHeaders = await page.locator('article.detail h2')
    .filter({ hasText: /description|fix me!/i }) // current impl may show "Fix me!"
    .allInnerTexts();
  console.log('Matching description headers:', descHeaders);
  if (descHeaders.length > 0) {
    console.warn('"Description" header (or Fix me!) is still visible!');
  }
  expect(descHeaders.length).toBe(0);
});

test('Density setting sync between Settings and List Pages', async ({ settingsPage, page }) => {
  await settingsPage.goto();

  const densityDropdown = settingsPage.page
    .locator('section')
    .filter({ hasText: 'List' })
    .getByRole('combobox');

  await expect(densityDropdown).toHaveValue('comfortable');
  await densityDropdown.selectOption('compact');
  await expect(densityDropdown).toHaveValue('compact');

  await page.getByRole('link', { name: 'Home' }).click();
  const listContainer = page.locator('[data-density]');
  await expect(listContainer).toHaveAttribute('data-density', 'compact');

  await page.getByRole('link', { name: 'Settings' }).click();
  await densityDropdown.selectOption('comfortable');
  await expect(densityDropdown).toHaveValue('comfortable');

  await page.getByRole('link', { name: 'Home' }).click();
  await expect(listContainer).toHaveAttribute('data-density', 'comfortable');
});


test('Settings Page theme does not affect header theme', async ({ settingsPage, page }) => {
  await settingsPage.goto();

  const settingsTheme = page.locator('section').filter({ hasText: 'Theme' }).locator('select');
  const headerTheme = page.locator('.theme-toggle select');

  await expect(settingsTheme).toHaveValue('light');
  await expect(headerTheme).toHaveValue('light');

  await settingsTheme.selectOption('dark');
  await expect(settingsTheme).toHaveValue('dark');
  await expect(headerTheme).toHaveValue('light');
});

test('Header theme does not affect Settings Page theme', async ({ settingsPage, page }) => {
  await settingsPage.goto();

  const settingsTheme = page.locator('section').filter({ hasText: 'Theme' }).locator('select');
  const headerTheme = page.locator('.theme-toggle select');

  await expect(settingsTheme).toHaveValue('light');
  await expect(headerTheme).toHaveValue('light');

  await headerTheme.selectOption('dark');
  await expect(headerTheme).toHaveValue('dark');
  await expect(settingsTheme).toHaveValue('light');
});

test('Detail fields checkboxes default to checked and can be toggled', async ({ settingsPage, page }) => {
  await settingsPage.goto();

  const checkboxes = page
    .locator('section')
    .filter({ hasText: 'Detail fields' })
    .locator('input[type="checkbox"]');

  const count = await checkboxes.count();
  expect(count).toBe(5);

  // all checked by default
  for (let i = 0; i < count; i++) {
    await expect(checkboxes.nth(i)).toBeChecked();
  }

  // uncheck all
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).uncheck();
    await expect(checkboxes.nth(i)).not.toBeChecked();
  }

  // re-check all
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).check();
    await expect(checkboxes.nth(i)).toBeChecked();
  }
});


test('Changing page size in Settings updates List Page count', async ({ page, settingsPage, listPage }) => {
  await settingsPage.goto();
  await expect(settingsPage.pageSizeInput).toHaveValue('20');

  await changePageSizeUp(settingsPage.pageSizeInput, '25');
  await page.getByRole('link', { name: 'Home' }).click();
  await listPage.assertCount(25);

  await page.getByRole('link', { name: 'Settings' }).click();
  await changePageSizeDown(settingsPage.pageSizeInput, '10');
  await page.getByRole('link', { name: 'Home' }).click();
  await listPage.assertCount(10);
});
