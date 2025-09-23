import { test } from '../fixtures/test-fixtures';
import { InMemory } from '../utils/inMemory';

test('should show correct Pokémon after clicking from list', async ({ listPage, page }) => {

  const firstName = await listPage.getFirstPokemonName();
  InMemory.set('pokemonName', firstName);
  console.log(`Stored in memory: ${firstName}`);
 const detailPage: PokemonDetailPage = await listPage.clickPokemonByIndex(0);

  // Add listeners for browser + API errors
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      console.log(` BROWSER ERROR: ${msg.text()}`);
    }
  });

   page.on('response', async (response) => {
      if (response.url().includes('/pokemon/')) {
        if (!response.ok()) {
          console.log(`❌ API FAILED: ${response.url()} -> ${response.status()} ${response.statusText()}`);
        } else {
          console.log(`✅ API SUCCESS: ${response.url()} -> ${response.status()}`);
        }
      }
    });

  const storedName = InMemory.get<string>('pokemonName');
  await detailPage.assertPokemonName(storedName!);
});
