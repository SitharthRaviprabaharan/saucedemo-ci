import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';

import { loginData } from '../../test-data/loginData';
import { PRODUCTS } from '../../constants/products';

test.describe('Cart Module', () => {

    test.beforeEach(async ({ page }) => {

        const login = new LoginPage(page);

        await login.navigate();

        await login.login(
            loginData.standardUser.username,
            loginData.standardUser.password
        );

    });

    test('@smoke @sanity User can navigate to Cart', async ({ page }) => {

        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.openCart();

        await cart.verifyCartPageLoaded();

    });

    test('@smoke Product added from Inventory appears in Cart', async ({ page }) => {

        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addToCart(PRODUCTS.backpack);

        await inventory.openCart();

        await cart.verifyProductExists(PRODUCTS.backpack);

    });

    test('@regression Continue Shopping returns to Inventory', async ({ page }) => {

        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.openCart();

        await cart.continueShopping();

        await inventory.verifyInventoryPageLoaded();

    });

    test('@regression Checkout button opens Checkout page', async ({ page }) => {

        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.openCart();

        await cart.checkout();

        await expect(page).toHaveURL(/checkout-step-one/);

    });

    test('@regression Removing product empties the cart', async ({ page }) => {

        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addToCart(PRODUCTS.backpack);

        await inventory.openCart();

        await cart.removeProduct(PRODUCTS.backpack);

        expect(await cart.getCartItemCount()).toBe(0);

    });

});