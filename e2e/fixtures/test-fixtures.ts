import { test as base } from '@playwright/test';
import { PokemonListPage } from '../pages/pokemonList.page';
import { PokemonDetailPage } from '../pages/pokemonDetail.page';
import { SettingsPage } from '../pages/settings.page';
import { InMemory } from '../utils/inMemory';


type Fixtures = {
  listPage: PokemonListPage;
  detailPage: PokemonDetailPage;
  settingsPage: SettingsPage;
};

export const test = base.extend<Fixtures>({
  // ✅ Clear InMemory before each test
  page: async ({ page }, use) => {
    InMemory.clear();
    await use(page);
  },

  listPage: async ({ page }, use) => {
    const listPage = new PokemonListPage(page);
    await listPage.goto();
    await listPage.page.locator('.list-item').first().waitFor({ state: 'visible' });
    await use(listPage);
  },

  detailPage: async ({ page }, use) => {
    const detailPage = new PokemonDetailPage(page);
    await use(detailPage);
  },

  settingsPage: async ({ page }, use) => {
    const settingsPage = new SettingsPage(page);
    await settingsPage.goto();
    await settingsPage.page.locator('input[type="number"]').waitFor({ state: 'visible' });
    await use(settingsPage);
  },
});
