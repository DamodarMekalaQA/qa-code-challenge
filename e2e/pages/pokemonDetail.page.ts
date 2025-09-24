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

    async assertPokemonDescription() {
      const description = this.page.locator('.description');
      try {
        await expect(description).toBeVisible({ timeout: 3000 });
      } catch {
        throw new Error(
          `Description is missing on the Pokémon Detail Page.
           DOM currently shows <h2>Fix me!</h2> instead of a proper description section.`
        );
      }
    }

async assertCoreSections() {
  await expect(this.page.locator('article.detail h1')).toBeVisible();
  await expect(this.page.locator('.detail-header img')).toBeVisible();
  const typesCount = await this.page.locator('ul.types li').count();
  expect(typesCount).toBeGreaterThan(0);
  const abilitiesCount = await this.page.locator('ul.abilities li').count();
  expect(abilitiesCount).toBeGreaterThan(0);
  const hwCount = await this.page.locator('section:has(h2:has-text("Height & Weight")) ul li').count();
  expect(hwCount).toBeGreaterThan(0);
  const statsCount = await this.page.locator('ul.stats li').count();
  expect(statsCount).toBeGreaterThan(0);

}
}

