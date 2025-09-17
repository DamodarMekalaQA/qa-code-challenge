import { expect } from '@playwright/test';
import { test } from '../fixtures/test-fixtures';
import { changePageSizeUp, changePageSizeDown } from '../utils/pageSizeHelpers';

test('List Page change reflects in Settings Page (ArrowUp)', async ({ page }) => {
  await page.goto('/');
  const listInput = page.locator('input[type="number"]');

  // Default should be 20
  await expect(listInput).toHaveValue('20');

  // Change to 25
  await changePageSizeUp(listInput, '25');
  console.log('✅ List Page changed to 25');

  // Navigate via nav link
  await page.getByRole('link', { name: 'Settings' }).click();

  const settingsInput = page.locator('input[type="number"]');
  await expect(settingsInput).toHaveValue('25');
  console.log('✅ Settings Page reflected 25');
});

test('List Page change reflects in Settings Page (ArrowDown)', async ({ page }) => {
  await page.goto('/');
  const listInput = page.locator('input[type="number"]');

  // Start from 25 so we can decrease
  await changePageSizeUp(listInput, '25');

  // Now decrease back to 20
  await changePageSizeDown(listInput, '20');
  console.log('✅ List Page decreased back to 20');

  // Navigate via nav link
  await page.getByRole('link', { name: 'Settings' }).click();

  const settingsInput = page.locator('input[type="number"]');
  await expect(settingsInput).toHaveValue('20');
  console.log('✅ Settings Page reflected 20');
});


// 🔼 Settings → List (ArrowUp)
test('Settings Page change reflects in List Page (ArrowUp)', async ({ page }) => {
  // Step 1: Go to Settings Page
  await page.goto('/settings');
  const settingsInput = page.locator('input[type="number"]');

  // Default should be 20
  await expect(settingsInput).toHaveValue('20');

  // Step 2: Change to 25
  await changePageSizeUp(settingsInput, '25');
  console.log('✅ Settings Page changed to 25');

  // Step 3: Navigate back to List Page via nav link
  await page.getByRole('link', { name: 'Home' }).click();
  const listInput = page.locator('input[type="number"]');

  // Step 4: Verify List Page reflects 25
  await expect(listInput).toHaveValue('25');
  console.log('✅ List Page reflected 25');
});

// 🔽 Settings → List (ArrowDown)
test('Settings Page change reflects in List Page (ArrowDown)', async ({ page }) => {
  // Step 1: Go to Settings Page
  await page.goto('/settings');
  const settingsInput = page.locator('input[type="number"]');

  // First bump it up to 25 so we can decrease
  await changePageSizeUp(settingsInput, '25');

  // Step 2: Change back to 20
  await changePageSizeDown(settingsInput, '20');
  console.log('✅ Settings Page changed back to 20');

  // Step 3: Navigate back to List Page via nav link
  await page.getByRole('link', { name: 'Home' }).click();
  const listInput = page.locator('input[type="number"]');

  // Step 4: Verify List Page reflects 20
  await expect(listInput).toHaveValue('20');
  console.log('✅ List Page reflected 20');
});

test('Theme change in List Page reflects in Settings Page', async ({ page }) => {
  // Step 1: Go to List Page
  await page.goto('/');

  // Target theme dropdown explicitly by label or role
  const themeDropdown = page.getByLabel('Theme:'); // safest if label exists
  await expect(themeDropdown).toHaveValue('light');

  // Step 2: Change to dark
  await themeDropdown.selectOption('dark'); // use lowercase value
  await expect(themeDropdown).toHaveValue('dark');
  console.log('✅ List Page theme changed to dark');

  // Step 3: Navigate to Settings Page
  await page.getByRole('link', { name: 'Settings' }).click();

  // Again, target by label to avoid collision with page-size select
  const settingsDropdown = page.getByLabel('Theme:');
  await expect(settingsDropdown).toHaveValue('dark');
  console.log('✅ Settings Page theme reflected dark');
});


test('Theme change in Settings Page reflects in List Page', async ({ page }) => {
  // Step 1: Go to Settings Page
  await page.goto('/settings');

  // Target theme dropdown explicitly
  const settingsDropdown = page.getByLabel('Theme:');
  await expect(settingsDropdown).toHaveValue('light');

  // Step 2: Change to dark
  await settingsDropdown.selectOption('dark');
  await expect(settingsDropdown).toHaveValue('dark');
  console.log('✅ Settings Page theme changed to dark');

  // Step 3: Navigate back to List Page
  await page.getByRole('link', { name: 'Home' }).click();

  // Step 4: Verify List Page reflects the same value
  const listDropdown = page.getByLabel('Theme:');
  await expect(listDropdown).toHaveValue('dark');
  console.log('✅ List Page theme reflected dark');
});