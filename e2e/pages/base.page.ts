import { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { ENV } from '../utils/env';

export class BasePage {
  constructor(protected page: Page) {}

  /** Navigate to a path (defaults to homepage) */
  async goto(path: string = '/') {
    await this.page.goto(`${ENV.BASE_URL}${path}`);
  }

  /** Take a screenshot with a given name */
  async takeScreenshot(name: string) {
    await this.page.screenshot({
      path: `screenshots/${name}.png`,
      fullPage: true,
    });
  }

  /** Wait until the network is idle (no more calls in flight) */
  async waitForNetworkIdle(timeout = 2000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /** Assert page title contains text */
  async assertTitleContains(text: string) {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }

  /** Get text content from any locator */
  async getText(locator: string) {
    return this.page.locator(locator).innerText();
  }

  /** Click an element by locator */
  async click(locator: string) {
    await this.page.locator(locator).click();
  }

  /** Type into an input */
  async type(locator: string, value: string) {
    await this.page.locator(locator).fill(value);
  }
}
