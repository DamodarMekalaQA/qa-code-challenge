import { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { Locator } from '@playwright/test';
import { ENV } from '../utils/env';

export class BasePage {
  constructor(protected page: Page) {}

  // Navigate to a path (defaults to homepage)
  async goto(path: string = '/') {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    await this.page.goto(`${ENV.BASE_URL}${normalizedPath}`);
  }

  // Take a screenshot with a given name (stored per test if possible)
  async takeScreenshot(name: string) {
    const testInfo = (global as any).testInfo;
    const filePath = testInfo
      ? `${testInfo.outputPath()}/${name}.png`
      : `screenshots/${name}.png`;
    await this.page.screenshot({ path: filePath, fullPage: true });
  }

  // Wait until the network is idle
  async waitForNetworkIdle(timeout = 2000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  // Wait until an element is visible
  async waitForVisible(locator: string | Locator, timeout = 5000) {
    await this.asLocator(locator).waitFor({ state: 'visible', timeout });
  }

  // Assert page title contains text
  async assertTitleContains(text: string) {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }

  // Assert text content of a locator
  async assertText(locator: string | Locator, expected: string) {
    await expect(this.asLocator(locator)).toHaveText(expected, { timeout: 5000 });
  }

  // Get text content from any locator
  async getText(locator: string | Locator) {
    return this.asLocator(locator).innerText();
  }

  // Click an element by locator
  async click(locator: string | Locator) {
    console.log(`Clicking on: ${locator}`);
    await this.asLocator(locator).click();
  }

  // Type into an input
  async type(locator: string | Locator, value: string) {
    await this.asLocator(locator).fill(value);
  }

  // Convert to Locator if input is string
  private asLocator(locator: string | Locator): Locator {
    return typeof locator === 'string' ? this.page.locator(locator) : locator;
  }
}
