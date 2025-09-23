import { BasePage } from './base.page';
import { expect } from '@playwright/test';


export class PokemonDetailPage extends BasePage {

  async assertPokemonName(expectedName: string) {
    const nameElement = this.page.locator('article.detail h1');
    try {
      const actual = await nameElement.textContent();
      console.log(`🧐 Detail page shows: "${actual?.trim()}" | expected: "${expectedName}"`);

      await expect(nameElement).toHaveText(expectedName, { timeout: 5000 });
    } catch {
      throw new Error(
        `Expected details page to show Pokémon "${expectedName}", but it did not render.
         Check if the API returned a 400 Bad Request for /pokemon/${expectedName}.
         Open the trace viewer to inspect what <h1> contained.`
      );
    }
  }
}

