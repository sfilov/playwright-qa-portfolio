import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Authentication & E2E Flow Scenarios (POM)', () => {

  test('Positive: Valid user logs in and adds product to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Стъпки на Login страницата
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    // 2. Проверка, че сме влезли успешно (през InventoryPage)
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');

    // 3. Действие и проверка на новата страница (InventoryPage)
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('Negative: Locked/Invalid credentials return proper error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('locked_out_user', 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

});