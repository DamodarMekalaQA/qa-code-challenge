import { BasePage } from './base.page';
import { expect } from '@playwright/test';       // ✅ from Playwright
import { test } from '../fixtures/test-fixtures'; // ✅ from your fixtures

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

}
