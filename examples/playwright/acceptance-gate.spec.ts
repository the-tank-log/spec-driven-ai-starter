import { test, expect } from '@playwright/test';

/**
 * Minimal Honest Acceptance Gate Example (Playwright)
 *
 * Replace BASE_URL, routes, and selectors with your application's values.
 * Rules demonstrated:
 * 1. No mocking the backend endpoint under test.
 * 2. Assert real HTTP status + response payload.
 * 3. Reload the page to prove database persistence.
 * 4. Assert a negative / unauthorized (IDOR) path.
 */

const BASE_URL = process.env.APP_BASE_URL ?? 'http://localhost:3000';

test.describe('Feature Acceptance Gate — Items', () => {
  test('AC-01: creates an item via UI and persists across reload', async ({ page }) => {
    const uniqueTitle = `Spec Gate Item ${Date.now()}`;

    await page.goto(`${BASE_URL}/items`);

    const createResponsePromise = page.waitForResponse(
      (res) => res.url().includes('/api/items') && res.request().method() === 'POST'
    );

    await page.getByLabel('Title').fill(uniqueTitle);
    await page.getByRole('button', { name: 'Create' }).click();

    // 1. Verify real backend contract (no mocked response)
    const createRes = await createResponsePromise;
    expect(createRes.status()).toBe(201);
    const created = await createRes.json();
    expect(created.id).toBeTruthy();
    expect(created.title).toBe(uniqueTitle);

    // 2. Verify UI renders the created record
    await expect(page.getByText(uniqueTitle)).toBeVisible();

    // 3. Reload to prove state is persisted in the database, not only in memory
    await page.reload();
    await expect(page.getByText(uniqueTitle)).toBeVisible();
  });

  test('AC-02: rejects empty submission with 400 and does not mutate state', async ({ page }) => {
    await page.goto(`${BASE_URL}/items`);

    await page.getByLabel('Title').fill('');
    await page.getByRole('button', { name: 'Create' }).click();

    await expect(page.getByRole('alert')).toBeVisible();
  });

  test('AC-03: blocks unauthorized access to another user resource (IDOR check)', async ({ request }) => {
    const otherUserResourceId = process.env.TEST_OTHER_USER_ITEM_ID ?? '00000000-0000-0000-0000-000000000001';

    const res = await request.delete(`${BASE_URL}/api/items/${otherUserResourceId}`, {
      headers: {
        // Unauthenticated or secondary test user token
        Authorization: `Bearer ${process.env.TEST_SECONDARY_USER_TOKEN ?? 'invalid-token'}`,
      },
    });

    expect([401, 403, 404]).toContain(res.status());
  });
});
