import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { loginData } from '../../test-data/loginData';
import { SORT_OPTIONS } from '../../constants/sortOptions';

test.describe('Inventory', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(loginData.standardUser.username, loginData.standardUser.password);
  });

  test('@smoke @sanity Inventory page displays products after login', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).not.toHaveCount(0);
  });

  test('@regression Products can be sorted by name A to Z', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy(SORT_OPTIONS.nameAZ);

    const names = await inventoryPage.getProductNames();
    const expectedOrder = [...names].sort((a, b) => a.localeCompare(b));

    expect(names).toEqual(expectedOrder);
  });

  test('@regression Products can be sorted by name Z to A', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy(SORT_OPTIONS.nameZA);

    const names = await inventoryPage.getProductNames();
    const expectedOrder = [...names].sort((a, b) => b.localeCompare(a));

    expect(names).toEqual(expectedOrder);
  });

  test('@regression Products can be sorted by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy(SORT_OPTIONS.priceLowToHigh);

    const prices = await inventoryPage.getProductPrices();
    const expectedOrder = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(expectedOrder);
  });

  test('@regression Products can be sorted by price high to low', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy(SORT_OPTIONS.priceHighToLow);

    const prices = await inventoryPage.getProductPrices();
    const expectedOrder = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(expectedOrder);
  });

  test('@smoke @regression Adding a product to cart updates cart badge', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const productNames = await inventoryPage.getProductNames();

    await inventoryPage.addToCart(productNames[0]);

    expect(await inventoryPage.getCartBadgeCount()).toBe(1);
  });

  test('@regression Removing a product from cart updates cart badge', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const productNames = await inventoryPage.getProductNames();

    await inventoryPage.addToCart(productNames[0]);
    await inventoryPage.removeFromCart(productNames[0]);

    expect(await inventoryPage.getCartBadgeCount()).toBe(0);
  });

  test('@regression Adding multiple products increments cart badge correctly', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const productNames = await inventoryPage.getProductNames();

    await inventoryPage.addToCart(productNames[0]);
    await inventoryPage.addToCart(productNames[1]);

    expect(await inventoryPage.getCartBadgeCount()).toBe(2);
  });
});