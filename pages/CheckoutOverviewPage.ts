import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { URLS } from '../constants/urls';

export class CheckoutOverviewPage extends BasePage {

  readonly pageTitle: Locator;

  readonly inventoryItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;

  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;

  readonly cancelButton: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {

    super(page);

    this.pageTitle = page.locator('.title');

    this.inventoryItems = page.getByTestId('inventory-item');

    this.itemNames = page.getByTestId('inventory-item-name');

    this.itemPrices = page.getByTestId('inventory-item-price');

    this.paymentInformation = page.getByTestId('payment-info-value');

    this.shippingInformation = page.getByTestId('shipping-info-value');

    this.itemTotal = page.getByTestId('subtotal-label');

    this.tax = page.getByTestId('tax-label');

    this.total = page.getByTestId('total-label');

    this.cancelButton = page.getByTestId('cancel');

    this.finishButton = page.getByTestId('finish');

  }

  async navigate() {

    await this.goto(URLS.checkoutOverview);

  }

  async finishCheckout() {

    await this.finishButton.click();

  }

  async cancelCheckout() {

    await this.cancelButton.click();

  }

  async getItemTotal(): Promise<number> {

    const text = await this.itemTotal.textContent();

    return Number(text?.replace('Item total: $', ''));

  }

  async getTax(): Promise<number> {

    const text = await this.tax.textContent();

    return Number(text?.replace('Tax: $', ''));

  }

  async getTotal(): Promise<number> {

    const text = await this.total.textContent();

    return Number(text?.replace('Total: $', ''));

  }

}