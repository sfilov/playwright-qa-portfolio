import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import users from '../test-data/users.json';

test.describe('Catalog Sorting & Account Security', () => {

  test('@regression Sort products by price from low to high', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    // Избираме сортиране "Price (low to high)" -> value="lohi"
    await inventoryPage.sortBy('lohi');

    const actualPrices = await inventoryPage.getAllPrices();
    // Създаваме копие на масива и го сортираме възходящо с JavaScript
    const expectedSortedPrices = [...actualPrices].sort((a, b) => a - b);

    // Проверяваме дали цените на екрана съвпадат с математически сортирания списък
    expect(actualPrices).toEqual(expectedSortedPrices);
    expect(actualPrices[0]).toBe(7.99);
  });

  test('@regression Locked out user cannot log in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.lockedOutUser.username, users.lockedOutUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

});  