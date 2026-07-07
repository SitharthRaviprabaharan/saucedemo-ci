import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { URLS } from '../constants/urls';

export class CheckoutCompletePage extends BasePage {

    readonly pageTitle: Locator;
    readonly completeHeader: Locator;
    readonly completeText: Locator;
    readonly completeImage: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page) {
        super(page);

        this.pageTitle = page.locator('.title');
        this.completeHeader = page.getByTestId('complete-header');
        this.completeText = page.getByTestId('complete-text');
        this.completeImage = page.getByTestId('pony-express');
        this.backHomeButton = page.getByTestId('back-to-products');
    }

    async navigate(): Promise<void> {
        await this.goto(URLS.checkoutComplete);
    }

    async backHome(): Promise<void> {
        await this.backHomeButton.click();
    }
}