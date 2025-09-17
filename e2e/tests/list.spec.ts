import { expect } from '@playwright/test';
import { test } from '../fixtures/test-fixtures';
import { changePageSizeUp, changePageSizeDown, appendToPageSize, tryAppendValue } from '../utils/pageSizeHelpers';

test.describe('List Page Pagination', () => {

  test('Next button should load a different set of Pokémon', async ({ listPage }) => {
    // Capture the initial list of Pokémon
    const original = await listPage.getAllNames();

    // Click the Next button
    await listPage.clickNext();

    // Compare list before and after
    const changed = await listPage.listChanged(original);

    // ❌ Will FAIL now because Next button is broken
    expect(changed).toBe(true);
  });
  test('Prev button should be disabled on the first page', async ({ listPage }) => {
    // Directly assert disabled state
    await expect(listPage.prevButton).toBeDisabled();
  });

  test('Prev button should return to the first set after navigating Next', async ({ listPage }) => {
    // Capture original set
    const original = await listPage.getAllNames();

    // Go to Next page then back to Prev
    await listPage.clickNext();
    await listPage.clickPrev();

    // Get the list again
    const backToOriginal = await listPage.getAllNames();

    // ❌ Will FAIL now because Prev is broken
    expect(backToOriginal).toEqual(original);
  });


test('default page size should display 20 Pokémon and show 20 in both list and settings page boxes', async ({ listPage, settingsPage }) => {
  // Go to List Page first
  await listPage.goto();

  // Verify 20 Pokémon are displayed
  const count = await listPage.getCount();
  expect(count).toBe(20);

  // Verify List Page input shows 20
  await expect(listPage.pageSizeInput).toHaveValue('20');

  // Go to Settings Page
  await settingsPage.goto();

  // Verify Settings Page input also shows 20
  const settingsValue = await settingsPage.getPageSize();
  expect(settingsValue).toBe(20);

  // Logs
  console.log(`✅ List page count: ${count}`);
  console.log(`✅ Settings page input value: ${settingsValue}`);
});

test('List Page renders correct number of Pokémon for page size changes', async ({ page }) => {
  await page.goto('/');

  const listInput = page.locator('input[type="number"]');
  const listItems = page.locator('.list-item');

  // Default should be 20
  await expect(listInput).toHaveValue('20');
  await expect(listItems).toHaveCount(20);
  console.log('✅ Default list page shows 20 Pokémon');

  // Increase to 25
  await changePageSizeUp(listInput, '25');
  await expect(listInput).toHaveValue('25');
  await expect(listItems).toHaveCount(25);
  console.log('✅ List page shows 25 Pokémon after ArrowUp');

  // Decrease back to 20
  await changePageSizeDown(listInput, '20');
  await expect(listInput).toHaveValue('20');
  await expect(listItems).toHaveCount(20);
  console.log('✅ List page shows 20 Pokémon after ArrowDown');
});

test('List Page enforces minimum page size', async ({ page }) => {
  await page.goto('/');

  const listInput = page.locator('input[type="number"]');

  // Ensure starting point
  await expect(listInput).toHaveValue('20');

  // Keep pressing ArrowDown until no change
  let prevValue = await listInput.inputValue();
  for (let i = 0; i < 10; i++) { // enough iterations to reach min
    await listInput.press('ArrowDown');
    await page.waitForTimeout(100);
    const current = await listInput.inputValue();

    // If no change, we've hit the minimum
    if (current === prevValue) {
      break;
    }
    prevValue = current;
  }

  // Assert final value is 5
  await expect(listInput).toHaveValue('5');

  // Extra proof: pressing ArrowDown again does NOT go below 5
  await listInput.press('ArrowDown');
  await expect(listInput).toHaveValue('5');

  console.log('✅ Page size input enforces minimum = 5');
});

test('List Page respects API total when large number appended', async ({ page, request }) => {
  // Step 1: Get API total count
  const res = await request.get('https://pokeapi.co/api/v2/pokemon?limit=1');
  const apiData = await res.json();
  const totalCount = apiData.count;
  console.log(`ℹ️ API total Pokémon = ${totalCount}`);

  // Step 2: Navigate to List Page
  await page.goto('/');
  const listInput = page.locator('input[type="number"]');
  const listItems = page.locator('.list-item');

  // Ensure default is 20
  await expect(listInput).toHaveValue('20');

  // Step 3: Append "00" → turns 20 → 2000
  await appendToPageSize(listInput, '00', '2000');
  console.log('✅ Page size input now 2000');

  // Step 4: Validate list respects API cap
  const renderedCount = await listItems.count();
  console.log(`ℹ️ Rendered Pokémon = ${renderedCount}`);
  expect(renderedCount).toBeLessThanOrEqual(totalCount);
});


test('List Page only accepts appending 0 or 5, rejects others', async ({ page }) => {
  await page.goto('/');

  const listInput = page.locator('input[type="number"]');

  // Default should be 20
  await expect(listInput).toHaveValue('20');

  // ✅ Allowed: append "0" → becomes 200
  await tryAppendValue(listInput, '0', '200');
  console.log('✅ Appending 0 worked (20 → 200)');

  // Reset
  await page.goto('/');
  await expect(listInput).toHaveValue('20');

  // ✅ Allowed: append "5" → becomes 205
  await tryAppendValue(listInput, '5', '205');
  console.log('✅ Appending 5 worked (20 → 205)');

  // Reset
  await page.goto('/');
  await expect(listInput).toHaveValue('20');

  // ❌ Disallowed digits: 1, 2, 3, 4, 6, 7, 8, 9 → should remain "20"
  for (const d of ['1','2','3','4','6','7','8','9']) {
    await tryAppendValue(listInput, d, '20');
    console.log(`✅ Appending ${d} did not change value (still 20)`);
  }

  // ❌ Non-numeric input: "a", "!", "@" → should remain "20"
  for (const val of ['a','!','@']) {
    await tryAppendValue(listInput, val, '20');
    console.log(`✅ Appending "${val}" did not change value (still 20)`);
  }
});


   });
