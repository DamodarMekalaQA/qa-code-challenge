import { test } from '../fixtures/test-fixtures';
import { expect } from '@playwright/test';
import { changePageSizeUp, changePageSizeDown } from '../utils/pageSizeHelpers';

test('Density setting sync between Settings and List Pages', async ({ settingsPage, page }) => {
  await settingsPage.goto();
// Grab density dropdown only inside "List" section
  const densityDropdown = settingsPage.page
    .locator('section')
    .filter({ hasText: 'List' })
    .getByRole('combobox');

  await expect(densityDropdown).toHaveValue('comfortable');
  console.log('Default density is comfortable');

  await densityDropdown.selectOption('compact');
  await expect(densityDropdown).toHaveValue('compact');
  console.log('Density changed to compact in Settings');

  await page.getByRole('link', { name: 'Home' }).click();
  const listContainer = page.locator('[data-density]');
  await expect(listContainer).toHaveAttribute('data-density', 'compact');
  console.log('List Page reflected compact density');

  await page.getByRole('link', { name: 'Settings' }).click();
  await densityDropdown.selectOption('comfortable');
  await expect(densityDropdown).toHaveValue('comfortable');
  console.log('Density changed back to comfortable in Settings');

  await page.getByRole('link', { name: 'Home' }).click();
  await expect(listContainer).toHaveAttribute('data-density', 'comfortable');
  console.log('List Page reflected comfortable density');
});


test('Settings Page theme does not affect header theme', async ({ settingsPage, page }) => {
  await settingsPage.goto('/settings');

  const settingsTheme = page.locator('section', { hasText: 'Theme' }).locator('select');
  const headerTheme = page.locator('.theme-toggle select');

  await expect(settingsTheme).toHaveValue('light');
  await expect(headerTheme).toHaveValue('light');

  await settingsTheme.selectOption('dark');
  await expect(settingsTheme).toHaveValue('dark');
  console.log('Changed theme to dark in Settings Page');

  await expect(headerTheme).toHaveValue('light');
  console.log('Header theme did not change when Settings theme changed');
});

test('Header theme does not affect Settings Page theme', async ({ settingsPage, page }) => {
  await settingsPage.goto('/settings');

  const settingsTheme = page.locator('section', { hasText: 'Theme' }).locator('select');
  const headerTheme = page.locator('.theme-toggle select');

  await expect(settingsTheme).toHaveValue('light');
  await expect(headerTheme).toHaveValue('light');

  await headerTheme.selectOption('dark');
  await expect(headerTheme).toHaveValue('dark');
  console.log('Changed header theme to dark');

  await expect(settingsTheme).toHaveValue('light');
  console.log('Settings theme did not change when Header theme changed');
});


test('Unchecking detail field hides it on Pokémon Detail Page', async ({ settingsPage, page }) => {
  await settingsPage.goto('/settings');

  const detailCheckboxes = page.locator('section:has(h2:text("Detail fields")) input[type="checkbox"]');
  const firstCheckbox = detailCheckboxes.nth(0);

  await expect(firstCheckbox).toBeChecked();
  await firstCheckbox.uncheck();
  await expect(firstCheckbox).not.toBeChecked();

  await page.getByRole('link', { name: 'Home' }).click();
  await page.locator('.list-item').first().click();

  // Ensure detail page rendered, not API error
  await expect(page.locator('.pokemon-detail')).toBeVisible();
  await expect(page.locator('text=Bad Request')).toHaveCount(0);

  // Now verify unchecked field is hidden
  const fieldSelector = page.locator('.pokemon-detail >> text=Types');
  await expect(fieldSelector).toHaveCount(0);
});


test('Detail fields checkboxes default to checked and can be toggled', async ({ settingsPage, page }) => {
  await settingsPage.goto('/settings');

  const checkboxes = page.locator('section:has(h2:text("Detail fields")) input[type="checkbox"]');
  const count = await checkboxes.count();
  expect(count).toBe(5);

  for (let i = 0; i < count; i++) {
    await expect(checkboxes.nth(i)).toBeChecked();  }
  console.log('All 5 checkboxes are checked by default');

  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).uncheck();
    await expect(checkboxes.nth(i)).not.toBeChecked();
  }
  console.log('All 5 checkboxes were unchecked');

  // Step 5: Check them all again
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).check();
    await expect(checkboxes.nth(i)).toBeChecked();
  }
  console.log('All 5 checkboxes were checked again');
});


test('Changing page size in Settings updates List Page count', async ({ page, settingsPage, listPage }) => {
  await settingsPage.goto();
  await expect(settingsPage.pageSizeInput).toHaveValue('20');

  await changePageSizeUp(settingsPage.pageSizeInput, '25');
  console.log('Changed page size to 25 in Settings');

  await page.getByRole('link', { name: 'Home' }).click();
  await listPage.assertCount(25);
  console.log('List Page shows 25 Pokémon after Settings update');

  await page.getByRole('link', { name: 'Settings' }).click();
  await changePageSizeDown(settingsPage.pageSizeInput, '10');
  console.log('Changed page size to 10 in Settings');

  await page.getByRole('link', { name: 'Home' }).click();
  await listPage.assertCount(10);
  console.log('List Page shows 10 Pokémon after Settings update');
});
