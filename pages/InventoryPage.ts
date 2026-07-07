import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { URLS } from '../constants/urls';
import { SortOption } from '../constants/sortOptions';

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly cartBadge: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartIcon = page.getByTestId('shopping-cart-link');
  }

  async navigate(): Promise<void> {
    await this.goto(URLS.inventory);
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const rawPrices = await this.itemPrices.allTextContents();
    return rawPrices.map((price) => parseFloat(price.replace('$', '')));
  }

  private getItemCard(productName: string): Locator {
    return this.inventoryItems.filter({ hasText: productName });
  }

  async addToCart(productName: string): Promise<void> {
    await this.getItemCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    await this.getItemCard(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) return 0;
    const text = await this.cartBadge.textContent();
    return text ? parseInt(text, 10) : 0;
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
  }

  async addProductToCart(productName: string) {
    await this.addToCart(productName);
  }

  async verifyInventoryPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  async verifyCartBadgeCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
        await expect(this.cartBadge).toBeHidden();
    } else {
        await expect(this.cartBadge).toHaveText(expectedCount.toString());
    }
  }

  async addProductsToCart(products: string[]): Promise<void> {
    for (const product of products) {
        await this.addToCart(product);
    }
  }

  async removeProductsFromCart(products: string[]): Promise<void> {
    for (const product of products) {
        await this.removeFromCart(product);
    }
  }
}