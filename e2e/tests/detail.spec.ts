import { test } from '../fixtures/test-fixtures';
import { expect } from '@playwright/test';
import { InMemory } from '../utils/inMemory';

test('should show correct Pokémon after clicking from list', async ({ listPage, page }) => {

  const firstName = await listPage.getFirstPokemonName();
  InMemory.set('pokemonName', firstName);
  console.log(`Stored in memory: ${firstName}`);

  // Add listeners for browser + API errors
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      console.log(` BROWSER ERROR: ${msg.text()}`);
    }
  });

  page.on('response', async (response) => {
    if (response.url().includes('/pokemon/') && !response.ok()) {
      const body = await response.text();
      console.log(
        `API FAILED: ${response.url()} -> ${response.status()} ${response.statusText()}`
      );
      console.log(`Response body: ${body}`);
    }
  });

  const detailPage = await listPage.clickPokemonByIndex(0);

  const storedName = InMemory.get<string>('pokemonName');
  await detailPage.assertPokemonName(storedName!);
});
