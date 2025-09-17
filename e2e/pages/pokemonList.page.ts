import { BasePage } from './base.page';
import { expect } from '@playwright/test';       // ✅ from Playwright
import { test } from '../fixtures/test-fixtures'; // ✅ from your fixtures


export class PokemonListPage extends BasePage {
  // ✅ Locators
  readonly listItems: Locator;
  readonly prevButton: Locator;
  readonly nextButton: Locator;
  readonly pageSizeInput: Locator;

  constructor(page) {
    super(page);
    this.listItems = this.page.locator('.list-item');
    this.prevButton = this.page.getByRole('button', { name: 'Previous page' });
    this.nextButton = this.page.getByRole('button', { name: 'Next page' });
    this.pageSizeInput = this.page.locator('input[type="number"]');
  }

  // ✅ Methods
  async getAllNames(): Promise<string[]> {
    return this.listItems.allTextContents();
  }

  async getFirstPokemonName(): Promise<string> {
    return this.listItems.first().innerText();
  }

  async clickPokemonByIndex(index: number) {
    await this.listItems.nth(index).click();
  }

  async clickNext() {
    await this.nextButton.click();
  }

  async clickPrev() {
    await this.prevButton.click();
  }

  async listChanged(original: string[]): Promise<boolean> {
    const newList = await this.getAllNames();
    return JSON.stringify(newList) !== JSON.stringify(original);
  }

  async getCount(): Promise<number> {
    await this.listItems.first().waitFor({ state: 'visible' }); // ensure list is rendered
    return this.listItems.count();
  }
}
