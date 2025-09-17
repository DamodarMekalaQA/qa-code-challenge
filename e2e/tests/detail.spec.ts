import { expect } from '@playwright/test';
import { test } from '../fixtures/test-fixtures';
import { InMemory } from '../utils/inMemory';


test.describe('Pokémon Detail Page', () => {
  test('should show correct Pokémon after clicking from list', async ({ listPage, detailPage, page }) => {
    // Step 1: Capture and store first Pokémon name
    const firstName = await listPage.getFirstPokemonName();
    InMemory.set('pokemonName', firstName);
    console.log(`➡️ Stored in memory: ${firstName}`);

    // Step 2: Add listeners for errors (console + API)
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        console.log(`❌ BROWSER ERROR: ${msg.text()}`);
      }
    });

    page.on('response', async (response) => {
      if (response.url().includes('/pokemon/') && !response.ok()) {
        const body = await response.text();
        console.log(
          `❌ API FAILED: ${response.url()} -> ${response.status()} ${response.statusText()}`
        );
        console.log(`Response body: ${body}`);
      }
    });

    // Step 3: Click the first Pokémon
    await listPage.clickPokemonByIndex(0);

    // Step 4: Retrieve from memory and verify details page
    const storedName = InMemory.get<string>('pokemonName');
    await detailPage.assertPokemonName(storedName!);
  });
});
