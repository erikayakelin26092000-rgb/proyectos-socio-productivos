import { expect, test, type Page } from '@playwright/test';

/**
 * These tests describe the deck's observable behaviour. They are written
 * against roles and accessible names, not implementation details, so the
 * slide registry and component structure can change freely.
 */

test('loads without console or page errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('/');

  await expect(currentSlideStatus(page)).toContainText('Lámina 1 de 13');
  expect(errors).toEqual([]);
});

test('advances and rewinds with the keyboard', async ({ page }) => {
  await page.goto('/');

  await expect(currentSlideStatus(page)).toContainText('Lámina 1 de 13');

  await page.keyboard.press('ArrowRight');
  await expect(currentSlideStatus(page)).toContainText('Lámina 2 de 13');

  await page.keyboard.press('ArrowLeft');
  await expect(currentSlideStatus(page)).toContainText('Lámina 1 de 13');
});

test('walks every registered slide in order and returns home', async ({ page }) => {
  await page.goto('/');

  for (let slideNumber = 1; slideNumber <= 13; slideNumber += 1) {
    await expect(currentSlideStatus(page)).toContainText(`Lámina ${slideNumber} de 13`);
    if (slideNumber < 13) await page.keyboard.press('ArrowRight');
  }

  await expect(currentSlideStatus(page)).toContainText('¡Manos a la obra!');

  await page.keyboard.press('Home');
  await expect(currentSlideStatus(page)).toContainText('Lámina 1 de 13');
});

test('does not change slides while a modal is open', async ({ page }) => {
  await page.goto('/');

  const ideasTrigger = page.getByRole('button', { name: /ideas de proyecto/i });
  await ideasTrigger.click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  await page.keyboard.press('ArrowRight');
  await expect(currentSlideStatus(page)).toContainText('Lámina 1 de 13');

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(ideasTrigger).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(currentSlideStatus(page)).toContainText('Lámina 2 de 13');
});

test('scales slide typography from the projector controls', async ({ page }) => {
  await page.goto('/');

  const coverTitle = page.locator('main h1').first();
  const baseSize = await fontSizeOf(coverTitle);

  await page.getByRole('button', { name: /aumentar tamaño/i }).click();
  const largerSize = await fontSizeOf(coverTitle);
  expect(largerSize).toBeGreaterThan(baseSize);

  await page.getByRole('button', { name: /reducir tamaño/i }).click();
  await page.getByRole('button', { name: /reducir tamaño/i }).click();
  const smallerSize = await fontSizeOf(coverTitle);
  expect(smallerSize).toBeLessThan(baseSize);
});

test('jumps to a slide from the grid view', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: /cuadrícula/i }).click();
  const grid = page.getByRole('dialog');
  await expect(grid).toBeVisible();

  await grid.getByRole('button', { name: /marco legal/i }).click();
  await expect(grid).toBeHidden();
  await expect(currentSlideStatus(page)).toContainText('Lámina 3 de 13');
});

test('shows institutional credits and a WhatsApp contact', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('Unidad Educativa Hijos de Luz').first()).toBeVisible();
  await expect(page.getByText('Elvis Polanco').first()).toBeVisible();
  await expect(
    page.getByText('Bucaral, Flor Amarillo, Valencia, Edo. Carabobo').first(),
  ).toBeVisible();

  const whatsapp = page.getByRole('link', { name: /whatsapp/i }).first();
  await expect(whatsapp).toBeVisible();
  await expect(whatsapp).toHaveAttribute('href', 'https://wa.me/584144719804');
  await expect(whatsapp).toHaveAttribute('target', '_blank');
});

test('toggles the speaker notes with the N key and closes them with Escape', async ({ page }) => {
  await page.goto('/');
  await expect(currentSlideStatus(page)).toContainText('Lámina 1 de 13');

  await page.keyboard.press('n');
  const notes = page.getByRole('complementary', { name: /notas del orador/i });
  await expect(notes).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(notes).toBeHidden();
});

function currentSlideStatus(page: Page) {
  return page.getByRole('status');
}

async function fontSizeOf(locator: ReturnType<Page['locator']>): Promise<number> {
  const size = await locator.evaluate((element) => getComputedStyle(element).fontSize);
  return Number.parseFloat(size);
}
