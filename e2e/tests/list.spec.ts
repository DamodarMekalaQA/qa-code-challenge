import { expect } from '@playwright/test';
import { test } from '../fixtures/test-fixtures';
import { changePageSizeUp, changePageSizeDown, appendToPageSize, tryAppendValue } from '../utils/pageSizeHelpers';

test('Next button should load a different set of Pokémon', async ({ listPage }) => {
  const pageSize: number = parseInt(await listPage.pageSizeInput.inputValue(), 10);
  const original = await listPage.getAllNames();
  console.log(" list before clicking Next:", original);
  await listPage.clickNext();
   await listPage.page.waitForTimeout(3000);
   const newList = await listPage.getAllNames();
    console.log("New list after clicking Next:", newList);
  const changed = await listPage.listChanged(original);
  expect(changed).toBe(true);
   expect(newList.length).toBe(pageSize);
});

  test('Prev button should be disabled on the first page', async ({ listPage }) => {
    await expect(listPage.prevButton).toBeDisabled();
  });

  test('Prev button should return to the first set after navigating Next', async ({ listPage }) => {
    const original = await listPage.getAllNames();
    await listPage.clickNext();
    await expect(listPage.prevButton).toBeEnabled();
    await listPage.clickPrev();
    await listPage.page.waitForTimeout(1000);
    const backToOriginal = await listPage.getAllNames();
    expect(backToOriginal).toEqual(original);
  });


test('default page size should display 20 Pokémon and show 20 in both list and settings page boxes', async ({ listPage, settingsPage }) => {
  await listPage.goto();
  await listPage.assertCount(20);
  await expect(listPage.pageSizeInput).toHaveValue('20');
  await settingsPage.goto();
  await expect(settingsPage.pageSizeInput).toHaveValue('20');
  console.log(`List page count is 20 and settings page also shows 20`);
});

test('List Page renders correct number of Pokémon for page size changes', async ({ listPage }) => {
  await listPage.goto();

  // Default should be 20
  await expect(listPage.pageSizeInput).toHaveValue('20');
  await listPage.assertCount(20);

  // Increase to 25
  await changePageSizeUp(listPage.pageSizeInput, '25');
  await expect(listPage.pageSizeInput).toHaveValue('25');
  await listPage.assertCount(25);

  // Decrease back to 20
  await changePageSizeDown(listPage.pageSizeInput, '20');
  await expect(listPage.pageSizeInput).toHaveValue('20');
  await listPage.assertCount(20);
});

test('List Page enforces minimum page size', async ({ listPage }) => {
  await listPage.goto();
  await expect(listPage.pageSizeInput).toHaveValue('20');

  let prevValue = await listPage.pageSizeInput.inputValue();
  for (let i = 0; i < 10; i++) {
    await listPage.pageSizeInput.press('ArrowDown');
    await listPage.page.waitForTimeout(100);
    const current = await listPage.pageSizeInput.inputValue();
    if (current === prevValue) break;
    prevValue = current;
  }

  await expect(listPage.pageSizeInput).toHaveValue('5');
  await listPage.pageSizeInput.press('ArrowDown');
  await expect(listPage.pageSizeInput).toHaveValue('5');
});

test('List Page respects API total when large number appended', async ({ listPage, request }) => {
  const res = await request.get('https://pokeapi.co/api/v2/pokemon?limit=1');
  const apiData = await res.json();
  const totalCount = apiData.count;

  await listPage.goto();
  await expect(listPage.pageSizeInput).toHaveValue('20');

  await appendToPageSize(listPage.pageSizeInput, '00', '2000');
  const renderedCount = await listPage.getCount();
  expect(renderedCount).toBeLessThanOrEqual(totalCount);
});

test('List Page only accepts appending 0 or 5, rejects others', async ({ listPage }) => {
     await listPage.goto();
     await expect(listPage.pageSizeInput).toHaveValue('20');

     // Allowed: append "0" → becomes 200
     await tryAppendValue(listPage.pageSizeInput, '0', '200');

     // Reset
     await listPage.goto();
     await expect(listPage.pageSizeInput).toHaveValue('20');

     // Allowed: append "5" → becomes 205
     await tryAppendValue(listPage.pageSizeInput, '5', '205');

     // Reset
     await listPage.goto();
     await expect(listPage.pageSizeInput).toHaveValue('20');

     // Disallowed digits: 1, 2, 3, 4, 6, 7, 8, 9 → should remain "20"
     for (const d of ['1','2','3','4','6','7','8','9']) {
       await tryAppendValue(listPage.pageSizeInput, d, '20');
     }

     // Non-numeric input: "a", "!", "@" → should remain "20"
     for (const val of ['a','!','@']) {
       await tryAppendValue(listPage.pageSizeInput, val, '20');
     }
   });

   test('Clicking Pokédex brand navigates to Home', async ({ page }) => {
     await page.goto('/settings');
     await page.getByRole('link', { name: 'Pokédex' }).click();
     await expect(page).toHaveURL('/');
   });
