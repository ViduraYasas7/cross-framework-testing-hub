// ============================================================
// IT4100 – SQA Assignment 2026
// Automated Tests: Playwright
// Member: Yasassri W.H.V | IT Number: IT22054890
// System Under Test: https://www.pixelssuite.com/
// ============================================================

const { test, expect } = require('@playwright/test');

const URL = 'https://www.pixelssuite.com/';

// ── TC-A01: Homepage loads correctly ────────────────────────
test('TC-A01: Homepage loads correctly', async ({ page }) => {
  await page.goto(URL);
  await expect(page).toHaveTitle(/PixelsSuite/i);
  await page.screenshot({ path: 'screenshots/TC-A01-homepage.png', fullPage: true });
});

// ── TC-A02: Navigation menu items are visible ───────────────
test('TC-A02: All navigation menu items are visible', async ({ page }) => {
  await page.goto(URL);
  const menus = ['Document Converter', 'Editor', 'Resize', 'Crop', 'Compress', 'Image Converter', 'More'];
  for (const menu of menus) {
    const item = page.getByText(menu, { exact: false }).first();
    await expect(item).toBeVisible();
  }
  await page.screenshot({ path: 'screenshots/TC-A02-navigation.png' });
});

// ── TC-A03: Document Converter dropdown opens ───────────────
test('TC-A03: Document Converter dropdown opens and shows sub-options', async ({ page }) => {
  await page.goto(URL);
  await page.getByText('Document Converter', { exact: false }).first().click();
  await page.screenshot({ path: 'screenshots/TC-A03-doc-converter-dropdown.png' });
  await expect(page.getByText('Image → PDF', { exact: false }).or(page.getByText('Image to PDF', { exact: false })).first()).toBeVisible();
});

// ── TC-A04: Resize dropdown opens ───────────────────────────
test('TC-A04: Resize menu dropdown opens correctly', async ({ page }) => {
  await page.goto(URL);
  await page.getByText('Resize', { exact: false }).first().click();
  await page.screenshot({ path: 'screenshots/TC-A04-resize-dropdown.png' });
  await expect(page.getByText('Resize Image', { exact: false }).or(page.getByText('Bulk Resize', { exact: false })).first()).toBeVisible();
});

// ── TC-A05: Compress page loads ─────────────────────────────
test('TC-A05: Compress Image page loads successfully', async ({ page }) => {
  await page.goto(URL);
  await page.getByText('Compress', { exact: false }).first().click();
  await page.getByText('Compress Image', { exact: false }).first().click();
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/TC-A05-compress-page.png', fullPage: true });
  await expect(page).toHaveURL(/compress/i);
});

// ── TC-A06: Image Converter page loads ──────────────────────
test('TC-A06: Image Converter To JPG page loads successfully', async ({ page }) => {
  await page.goto(URL);
  await page.getByText('Image Converter', { exact: false }).first().click();
  await page.getByText('To JPG', { exact: false }).first().click();
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/TC-A06-image-converter-jpg.png', fullPage: true });
  await expect(page).toHaveURL(/jpg/i);
});

// ── TC-A07: Crop page loads ──────────────────────────────────
test('TC-A07: Crop JPG page loads successfully', async ({ page }) => {
  await page.goto(URL);
  await page.getByText('Crop', { exact: false }).first().click();
  await page.getByText('Crop JPG', { exact: false }).or(page.getByText('To JPG', { exact: false })).first().click();
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/TC-A07-crop-jpg.png', fullPage: true });
});

// ── TC-A08: More menu opens with sub-options ─────────────────
test('TC-A08: More menu shows Meme Generator, Color Picker etc.', async ({ page }) => {
  await page.goto(URL);
  await page.getByText('More', { exact: false }).first().click();
  await page.screenshot({ path: 'screenshots/TC-A08-more-dropdown.png' });
  await expect(page.getByText('Meme Generator', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('Color Picker', { exact: false }).first()).toBeVisible();
});

// ── TC-A09: Color Picker page loads ─────────────────────────
test('TC-A09: Color Picker tool page loads successfully', async ({ page }) => {
  await page.goto(URL);
  await page.getByText('More', { exact: false }).first().click();
  await page.getByText('Color Picker', { exact: false }).first().click();
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/TC-A09-color-picker.png', fullPage: true });
  await expect(page).toHaveURL(/color/i);
});

// ── TC-A10: Page is responsive on mobile viewport ────────────
test('TC-A10: Homepage is responsive on mobile screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(URL);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'screenshots/TC-A10-mobile-responsive.png', fullPage: true });
  const body = page.locator('body');
  await expect(body).toBeVisible();
});