import { test } from '../fixtures/test-fixtures';
import { expect } from '@playwright/test';
import { InMemory } from '../utils/inMemory';

test('should show correct Pokémon after clicking from list', async ({ listPage, page }) => {

  const firstName = await listPage.getFirstPokemonName();
  InMemory.set('pokemonName', firstName);
  console.log(`Stored in memory: ${firstName}`);

  const detailPage = await listPage.clickPokemonByIndex(0);
  const errorAlert = page.locator('div[role="alert"]');

   if (await errorAlert.count() > 0) {
      const errorText = (await errorAlert.textContent())?.trim();
      console.log(`Error Alert Text: ${errorText}`);

      await expect(errorAlert).toContainText('PARSING_ERROR');
      await expect(errorAlert).toContainText('Bad Request');
    } else {
      const storedName = InMemory.get<string>('pokemonName');
      await detailPage.assertPokemonName(storedName!);
    }
 });
