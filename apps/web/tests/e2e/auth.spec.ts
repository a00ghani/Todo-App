import { test, expect } from '@playwright/test';

test('test login flow', async ({ page }) => {
  await page.goto('/login');
  
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="password"]', 'securepassword');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('/dashboard');
  await expect(page.locator('text=My Todos')).toBeVisible();
});

test('test register flow', async ({ page }) => {
    await page.goto('/register');
    
    await page.fill('input[name="email"]', 'new@example.com');
    await page.fill('input[name="password"]', 'securepassword');
    await page.click('button[type="submit"]');
  
    await expect(page).toHaveURL('/dashboard');
  });
