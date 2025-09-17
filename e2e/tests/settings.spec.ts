import { expect } from '@playwright/test';
import { test } from '../fixtures/test-fixtures';

test('Density setting sync between Settings and List Pages', async ({ settingsPage, page }) => {
  // Step 1: Go to Settings Page
  await settingsPage.goto();

  // Grab density dropdown only inside "List" section
  const densityDropdown = settingsPage.page
    .locator('section')
    .filter({ hasText: 'List' })
    .getByRole('combobox');

  await expect(densityDropdown).toHaveValue('comfortable');
  console.log('✅ Default density is comfortable');

  // Step 2: Change to compact
  await densityDropdown.selectOption('compact');
  await expect(densityDropdown).toHaveValue('compact');
  console.log('✅ Density changed to compact in Settings');

  // Step 3: Navigate to List Page and verify
  await page.getByRole('link', { name: 'Home' }).click();
  const listContainer = page.locator('[data-density]');
  await expect(listContainer).toHaveAttribute('data-density', 'compact');
  console.log('✅ List Page reflected compact density');

  // Step 4: Change back to comfortable
  await page.getByRole('link', { name: 'Settings' }).click();
  await densityDropdown.selectOption('comfortable');
  await expect(densityDropdown).toHaveValue('comfortable');
  console.log('✅ Density changed back to comfortable in Settings');

  // Step 5: Verify again on List Page
  await page.getByRole('link', { name: 'Home' }).click();
  await expect(listContainer).toHaveAttribute('data-density', 'comfortable');
  console.log('✅ List Page reflected comfortable density');
});


test('Settings Page theme does not affect header theme', async ({ settingsPage, page }) => {
  // Go to Settings
  await settingsPage.goto('/settings');

  // Locate both selectors
  const settingsTheme = page.locator('section', { hasText: 'Theme' }).locator('select');
  const headerTheme = page.locator('.theme-toggle select');

  // Verify initial state
  await expect(settingsTheme).toHaveValue('light');
  await expect(headerTheme).toHaveValue('light');

  // Change theme in Settings
  await settingsTheme.selectOption('dark');
  await expect(settingsTheme).toHaveValue('dark');
  console.log('✅ Changed theme to dark in Settings Page');

  // Assert header theme still unchanged
  await expect(headerTheme).toHaveValue('light');
  console.log('✅ Header theme did not change when Settings theme changed');
});

test('Header theme does not affect Settings Page theme', async ({ settingsPage, page }) => {
  // Go to Settings
  await settingsPage.goto('/settings');

  // Locate both selectors
  const settingsTheme = page.locator('section', { hasText: 'Theme' }).locator('select');
  const headerTheme = page.locator('.theme-toggle select');

  // Verify initial state
  await expect(settingsTheme).toHaveValue('light');
  await expect(headerTheme).toHaveValue('light');

  // Change header theme to dark
  await headerTheme.selectOption('dark');
  await expect(headerTheme).toHaveValue('dark');
  console.log('✅ Changed header theme to dark');

  // Assert settings theme still unchanged
  await expect(settingsTheme).toHaveValue('light');
  console.log('✅ Settings theme did not change when Header theme changed');
});


test('Unchecking detail field hides it on Pokémon Detail Page', async ({ settingsPage, page }) => {
  await settingsPage.goto('/settings');

  const detailCheckboxes = page.locator('section:has(h2:text("Detail fields")) input[type="checkbox"]');
  const firstCheckbox = detailCheckboxes.nth(0);

  await expect(firstCheckbox).toBeChecked();
  await firstCheckbox.uncheck();
  await expect(firstCheckbox).not.toBeChecked();

  // Go to list and then detail page
  await page.getByRole('link', { name: 'Home' }).click();
  await page.locator('.list-item').first().click();

  // ✅ Ensure detail page rendered, not API error
  await expect(page.locator('.pokemon-detail')).toBeVisible();
  await expect(page.locator('text=Bad Request')).toHaveCount(0);

  // Now verify unchecked field is hidden
  const fieldSelector = page.locator('.pokemon-detail >> text=Types'); // adjust per field
  await expect(fieldSelector).toHaveCount(0);
});


test('Detail fields checkboxes default to checked and can be toggled', async ({ settingsPage, page }) => {
  // Step 1: Go to Settings Page
  await settingsPage.goto('/settings');

  // Locate all checkboxes inside the "Detail fields" section
  const checkboxes = page.locator('section:has(h2:text("Detail fields")) input[type="checkbox"]');
  const count = await checkboxes.count();

  // Step 2: Ensure there are 5 checkboxes
  expect(count).toBe(5);

  // Step 3: Verify all checkboxes are checked by default
  for (let i = 0; i < count; i++) {
    await expect(checkboxes.nth(i)).toBeChecked();
  }
  console.log('✅ All 5 checkboxes are checked by default');

  // Step 4: Uncheck all checkboxes
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).uncheck();
    await expect(checkboxes.nth(i)).not.toBeChecked();
  }
  console.log('✅ All 5 checkboxes were unchecked');

  // Step 5: Check them all again
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).check();
    await expect(checkboxes.nth(i)).toBeChecked();
  }
  console.log('✅ All 5 checkboxes were checked again');
});
