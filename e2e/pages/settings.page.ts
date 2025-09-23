import { BasePage } from './base.page';
import { expect } from '@playwright/test';
import { test } from '../fixtures/test-fixtures';
import { PokemonListPage } from './list.page';

export class SettingsPage extends BasePage {
  readonly pageSizeInput: Locator;

  constructor(page) {
    super(page);
    this.pageSizeInput = this.page.getByLabel('Page size:');
  }

  async goto() {
    await this.page.goto('/settings');
    // wait until input is visible
    await this.pageSizeInput.waitFor({ state: 'visible' });
  }

async uncheckAndOpenDetail(fieldIndex: number, listPage: PokemonListPage) {
  console.log('🔎 Navigating to Settings Page...');
  await this.goto();

  const checkboxes = this.page
    .locator('section')
    .filter({ hasText: /detail fields/i })
    .locator('input[type="checkbox"]');

  const total = await checkboxes.count();
  console.log(`🧾 Found ${total} checkboxes in "Detail fields"`);

  const targetCheckbox = checkboxes.nth(fieldIndex);

  // Verify default state
  await expect(targetCheckbox).toBeChecked();
  console.log(`✅ Checkbox at index ${fieldIndex} is checked by default`);

  // Uncheck
  console.log(`🚫 Unchecking checkbox at index ${fieldIndex}...`);
  await targetCheckbox.uncheck({ force: true });
  await expect(targetCheckbox).not.toBeChecked();
  console.log(`✅ Successfully unchecked checkbox at index ${fieldIndex}`);

  // Navigate to detail page
  console.log('🏠 Navigating to Home Page...');
  await this.page.getByRole('link', { name: 'Home' }).click();

  console.log('➡️ Opening first Pokémon from list...');
  await listPage.clickPokemonByIndex(0);

  // Collect headers for debugging
  await this.page.waitForSelector('article.detail');
  const headers = await this.page.locator('article.detail h2').allInnerTexts();
  console.log('📋 Headers found on detail page:', headers);

  return headers; // return for assertion if needed
}









  }


