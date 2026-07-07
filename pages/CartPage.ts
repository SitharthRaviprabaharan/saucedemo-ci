import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { URLS } from '../constants/urls';

export class CartPage extends BasePage {

    readonly pageTitle: Locator;
    readonly cartItems: Locator;
    readonly itemNames: Locator;
    readonly itemPrices: Locator;
    readonly itemQuantities: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        super(page);

        this.pageTitle = page.locator('.title');
        this.cartItems = page.getByTestId('inventory-item');
        this.itemNames = page.getByTestId('inventory-item-name');
        this.itemPrices = page.getByTestId('inventory-item-price');
        this.itemQuantities = page.locator('.cart_quantity');

        this.checkoutButton = page.getByTestId('checkout');
        this.continueShoppingButton = page.getByTestId('continue-shopping');
    }

    async navigate() {
        await this.goto(URLS.cart);
    }

    async verifyCartPageLoaded() {
        await expect(this.page).toHaveURL(/cart/);
        await expect(this.pageTitle).toHaveText('Your Cart');
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    async getCartItemCount(): Promise<number> {
        return this.cartItems.count();
    }

    async getProductNames(): Promise<string[]> {
        return this.itemNames.allTextContents();
    }

    async getProductPrices(): Promise<string[]> {
        return this.itemPrices.allTextContents();
    }

    async verifyProductExists(productName: string) {
        await expect(
            this.itemNames.filter({ hasText: productName })
        ).toBeVisible();
    }

    async removeProduct(productName: string) {
        await this.cartItems
            .filter({ hasText: productName })
            .getByRole('button', { name: 'Remove' })
            .click();
    }
    async proceedToCheckout(): Promise<void> {
        await this.checkoutButton.click();
    }

}