import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LogoutPage } from '../pages/LogoutPage';

test.describe('Authentication & E2E Checkout Flow', () => {

  test('Successful login, add to cart and complete checkout and Logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo('Simeon', 'Filov', '1000');
    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');

  });

  test('Successful logout from the application', async ({ page }) => {
      const loginPage = new LoginPage(page);
      const logoutPage = new LogoutPage(page);

      await loginPage.goto();
      await loginPage.login('standard_user', 'secret_sauce');

      await logoutPage.logout();

      await expect(loginPage.loginButton).toBeVisible();
    });

  test('Error message on invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

});