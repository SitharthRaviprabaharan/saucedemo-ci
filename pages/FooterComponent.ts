import { Locator, Page } from '@playwright/test';

export class FooterComponent {

    readonly twitter: Locator;
    readonly facebook: Locator;
    readonly linkedIn: Locator;
    readonly footerText: Locator;

    constructor(page: Page) {

        this.twitter = page.getByTestId('social-twitter');

        this.facebook = page.getByTestId('social-facebook');

        this.linkedIn = page.getByTestId('social-linkedin');

        this.footerText = page.locator('.footer_copy');

    }

}