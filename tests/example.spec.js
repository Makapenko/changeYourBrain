// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const url = route.request().url();
    const { hostname } = new URL(url);
    if (hostname === '127.0.0.1' || hostname === 'localhost') {
      route.continue();
      return;
    }
    route.abort();
  });

  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('opens the current day on first load', async ({ page }) => {
  await expect(page).toHaveTitle(/Твой мозг/);
  await expect(page.getByRole('heading', { name: 'Твой мозг — Твоя жизнь' })).toBeVisible();
  await expect(page.getByText('День 1')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Ваш мозг создает ваш разум' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Сегодня/ })).toHaveClass(/active/);
});

test('switches between main tabs', async ({ page }) => {
  await page.getByRole('button', { name: /Дни/ }).click();
  await expect(page.locator('.day-card').first()).toContainText('Ваш мозг создает ваш разум');

  await page.getByRole('button', { name: /Мой путь/ }).click();
  await expect(page.getByRole('heading', { name: 'Мой путь' })).toBeVisible();
});

test('saves day progress in localStorage after refresh', async ({ page }) => {
  await page.getByRole('button', { name: /Я прочитал/ }).click();
  await page.locator('.reason-input').first().fill('Хочу больше ясности');

  await page.reload();

  await expect(page.locator('.reason-input').first()).toHaveValue('Хочу больше ясности');
});
