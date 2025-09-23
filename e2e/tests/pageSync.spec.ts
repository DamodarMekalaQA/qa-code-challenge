import { test } from '../fixtures/test-fixtures';
import { expect } from '@playwright/test';
import { changePageSizeUp, changePageSizeDown } from '../utils/pageSizeHelpers';

test('List Page change reflects in Settings Page (ArrowUp)', async ({ listPage, settingsPage, page }) => {
  await listPage.goto();
  await expect(listPage.pageSizeInput).toHaveValue('20');

  await changePageSizeUp(listPage.pageSizeInput, '25');
  console.log('List Page changed to 25');
 await page.getByRole('link', { name: 'Settings' }).click();

  await expect(settingsPage.pageSizeInput).toHaveValue('25');
  console.log('Settings Page reflected 25');
});


test('List Page change reflects in Settings Page (ArrowDown)', async ({ listPage, settingsPage, page }) => {
  await listPage.goto();
  await changePageSizeUp(listPage.pageSizeInput, '25');
  await changePageSizeDown(listPage.pageSizeInput, '15');
  console.log('List Page decreased back to 15');

await page.getByRole('link', { name: 'Settings' }).click();
  await expect(settingsPage.pageSizeInput).toHaveValue('15');
  console.log('Settings Page reflected 15');
});

test('Settings Page change reflects in List Page (ArrowUp)', async ({ listPage, settingsPage, page }) => {
  await settingsPage.goto();
  await expect(settingsPage.pageSizeInput).toHaveValue('20');

  await changePageSizeUp(settingsPage.pageSizeInput, '25');
  console.log('Settings Page changed to 25');

  await page.getByRole('link', { name: 'Home' }).click();
   await expect(listPage.pageSizeInput).toHaveValue('25');
  console.log('List Page reflected 25');
});

test('Settings Page change reflects in List Page (ArrowDown)', async ({listPage, settingsPage, page }) => {
  await settingsPage.goto();
 await expect(settingsPage.pageSizeInput).toHaveValue('20');
  await changePageSizeUp(settingsPage.pageSizeInput, '25');
  await changePageSizeDown(settingsPage.pageSizeInput, '15');
  console.log('Settings Page changed back to 15');

  await page.getByRole('link', { name: 'Home' }).click();
 await expect(listPage.pageSizeInput).toHaveValue('15');
  console.log('List Page reflected 15');
});



test('Theme change in List Page reflects in Settings Page', async ({ page }) => {
  await page.goto('/');
  const themeDropdown = page.getByLabel('Theme:');
  await expect(themeDropdown).toHaveValue('light');

  await themeDropdown.selectOption('dark');
  await expect(themeDropdown).toHaveValue('dark');
  console.log('List Page theme changed to dark');

  await page.getByRole('link', { name: 'Settings' }).click();
  const settingsDropdown = page.getByLabel('Theme:');
  await expect(settingsDropdown).toHaveValue('dark');
  console.log('Settings Page theme reflected dark');
});


test('Theme change in Settings Page reflects in List Page', async ({ page }) => {
  await page.goto('/settings');

  const settingsDropdown = page.getByLabel('Theme:');
  await expect(settingsDropdown).toHaveValue('light');

  await settingsDropdown.selectOption('dark');
  await expect(settingsDropdown).toHaveValue('dark');
  console.log('Settings Page theme changed to dark');

  await page.getByRole('link', { name: 'Home' }).click();
  const listDropdown = page.getByLabel('Theme:');
  await expect(listDropdown).toHaveValue('dark');
  console.log('List Page theme reflected dark');
});

