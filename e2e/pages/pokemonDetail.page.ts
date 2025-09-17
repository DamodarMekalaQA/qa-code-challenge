import { BasePage } from './base.page';
import { expect } from '@playwright/test';       // ✅ from Playwright
import { test } from '../fixtures/test-fixtures'; // ✅ from your fixtures

export class PokemonDetailPage extends BasePage {
  async assertPokemonName(expectedName: string) {
    const nameElement = this.page.locator('h1, h2, .pokemon-name'); // flexible locator

    try {
      await expect(nameElement).toHaveText(new RegExp(expectedName, 'i'), {
        timeout: 5000,
      });
    } catch {
      throw new Error(
        `❌ Expected details page to show Pokémon "${expectedName}", but it did not render.

        👉 Likely cause: API returned 400 Bad Request.
        Hint: Check the network response for endpoint /pokemon/${expectedName}.`
      );
    }
  }
}
