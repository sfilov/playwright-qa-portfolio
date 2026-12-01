import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import users from '../test-data/users.json';

test.describe('Checkout Financial Calculations & Validation', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
  });

  test('@regression Verify item subtotal, tax and total calculation for multiple items', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Добавяме два продукта ($29.99 + $9.99 = $39.98)
    await inventoryPage.addBackpackToCart();
    await inventoryPage.addBikeLightToCart();
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(
      users.customerInfo.firstName,
      users.customerInfo.lastName,
      users.customerInfo.postalCode
    );

    const { subtotal, tax, total } = await checkoutPage.getPriceBreakdown();

    expect(subtotal).toBe(39.98);
    // Използваме toBeCloseTo(2) за избягване на грешки при закръгляне на дробни числа в JavaScript
    expect(subtotal + tax).toBeCloseTo(total, 2);
  });

  test('@regression Show validation error when customer info is missing', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    // Натискаме Continue без да попълним нищо
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
  });

});