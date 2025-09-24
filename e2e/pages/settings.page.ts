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
  await this.goto();
  const checkboxes = this.page
    .locator('section')
    .filter({ hasText: /detail fields/i })
    .locator('input[type="checkbox"]');
  const total = await checkboxes.count();
  const targetCheckbox = checkboxes.nth(fieldIndex);
  await expect(targetCheckbox).toBeChecked();
  await targetCheckbox.uncheck({ force: true });
  await expect(targetCheckbox).not.toBeChecked();
  await this.page.getByRole('link', { name: 'Home' }).click();
  await listPage.clickPokemonByIndex(0);
  await this.page.waitForSelector('article.detail');
  const headers = await this.page.locator('article.detail h2').allInnerTexts();
  return headers;
}









  }


