import { BasePage } from './base.page';
import { expect } from '@playwright/test';       // ✅ from Playwright
import { test } from '../fixtures/test-fixtures'; // ✅ from your fixtures

export class SettingsPage extends BasePage {
  readonly pageSizeInput: Locator;

  constructor(page) {
    super(page);
    // 👇 safer locator: input associated with the label "Page size:"
    this.pageSizeInput = this.page.getByLabel('Page size:');
  }

  async goto() {
    await this.page.goto('/settings');
    // wait until input is visible
    await this.pageSizeInput.waitFor({ state: 'visible' });
  }

  async getPageSize(): Promise<number> {
    const value = await this.pageSizeInput.inputValue();
    return parseInt(value.trim(), 10);
  }

  async setPageSize(size: number) {
    await this.pageSizeInput.fill(size.toString());
  }

  async increasePageSize(times: number = 1) {
    for (let i = 0; i < times; i++) {
      await this.pageSizeInput.press('ArrowUp');
    }
  }

  async decreasePageSize(times: number = 1) {
    for (let i = 0; i < times; i++) {
      await this.pageSizeInput.press('ArrowDown');
    }
  }
}
