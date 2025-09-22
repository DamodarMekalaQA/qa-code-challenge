import { expect } from '@playwright/test';
import { Locator } from '@playwright/test';


//Increase page size with ArrowUp until target
export async function changePageSizeUp(input: Locator, target: string) {
  while ((await input.inputValue()) !== target) {
    await input.press('ArrowUp');
    await input.page().waitForTimeout(200); // let React/Redux settle
  }
  await expect(input).toHaveValue(target);
}

//Decrease page size with ArrowDown until target
export async function changePageSizeDown(input: Locator, target: string) {
  while ((await input.inputValue()) !== target) {
    await input.press('ArrowDown');
    await input.page().waitForTimeout(200); // let React/Redux settle
  }
  await expect(input).toHaveValue(target);
}

//Append extra digits to the current input
export async function appendToPageSize(input: Locator, suffix: string, expected: string) {
  await input.type(suffix);       // append characters, e.g. "00"
  await input.press('Tab');       // trigger blur/change in React
  await expect(input).toHaveValue(expected);
}

//Try to append a value (digit or non-digit) and assert the final result
export async function tryAppendValue(input: Locator, value: string, expected: string) {
  const before = await input.inputValue();
  await input.type(value);     // attempt to append anything
  await input.press('Tab');    // blur to trigger change
  const after = await input.inputValue();
  expect(after).toBe(expected);
  return { before, after };
}

//Assert input box value equals expected string
export async function assertPageSize(input: Locator, expected: string) {
  await expect(input).toHaveValue(expected);
}

//Get page size value as number
export async function getPageSize(input: Locator): Promise<number> {
  const value = await input.inputValue();
  return parseInt(value.trim(), 10);
}
