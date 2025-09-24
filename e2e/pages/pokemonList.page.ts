import { BasePage } from './base.page';
import { expect } from '@playwright/test';
import { PokemonDetailPage } from './pokemonDetail.page';


export class PokemonListPage extends BasePage {
  // Locators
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
async goto() {
  await super.goto('/');
  await this.listItems.first().waitFor({ state: 'visible' }); // ensure list is loaded
}


// Get names of all Pokémon currently displayed in the list
  async getAllNames(): Promise<string[]> {
    return this.listItems.allTextContents();
  }

// Get the first Pokémon’s name
  async getFirstPokemonName(): Promise<string> {
    await this.listItems.first().waitFor({ state: 'visible', timeout: 10000 });
    return this.listItems.first().innerText();
  }

async clickPokemonByIndex(index: number): Promise<PokemonDetailPage> {
  const link = this.listItems.nth(index).locator('a');
  const href = await link.getAttribute('href');
  if (!href) {
    throw new Error(`No href found for Pokémon link at index ${index}`);
  }
  const normalizedHref = href.toLowerCase();
  console.log(`Clicking Pokémon link at index ${index}: ${href} (normalized: ${normalizedHref})`);

  await this.page.goto(normalizedHref);
  return new PokemonDetailPage(this.page);
}

// returns only the Pokémon name at index
async getPokemonNameByIndex(index: number): Promise<string> {
  const item = this.listItems.nth(index);
  await item.waitFor({ state: 'visible', timeout: 10000 });
  return (await item.innerText()).trim();
}

 // Go to next page
  async clickNext() {
    await this.nextButton.click();
  }

// Go to previous page
  async clickPrev() {
    await this.prevButton.click();
  }

 // Compare if list has changed after an action
  async listChanged(original: string[]): Promise<boolean> {
    const newList = await this.getAllNames();
    return JSON.stringify(newList) !== JSON.stringify(original);
  }

// Get number of Pokémon displayed in the list
  async getCount(): Promise<number> {
    await this.listItems.first().waitFor({ state: 'visible' });
    return this.listItems.count();
  }

  async assertCount(expected: number) {
      await expect(this.listItems).toHaveCount(expected);
    }

// Assert that the list of names matches a given array
async assertListEquals(expected: string[]) {
  const actual = await this.getAllNames();
  expect(actual).toEqual(expected);
}

}
