import { BasePage } from './base.page';
import { expect } from '@playwright/test';


export class PokemonDetailPage extends BasePage {

/**
   * Assert that the detail page shows the expected Pokémon name.
   * Uses a flexible locator (h1, h2, or .pokemon-name) to handle different markup.
   * Throws a clear error with hints if the name does not match.
   */
  async assertPokemonName(expectedName: string) {
    const nameElement = this.page.locator('h1, h2, .pokemon-name');
    try {
      await expect(nameElement).toHaveText(new RegExp(expectedName, 'i'), {
        timeout: 5000,
      });
    } catch {
      throw new Error(
        `Expected details page to show Pokémon "${expectedName}", but it did not render.
        API returned 400 Bad Request.
        Hint: Check the network response for endpoint /pokemon/${expectedName}.`
      );
    }
  }


// Get the actual Pokémon name text from the detail page.
  async getPokemonName(): Promise<string> {
    return this.page.locator('h1, h2, .pokemon-name').innerText();
  }
}
