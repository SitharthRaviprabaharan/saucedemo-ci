import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MenuPage extends BasePage {

    readonly menuButton: Locator;
    readonly closeButton: Locator;

    readonly allItems: Locator;
    readonly about: Locator;
    readonly logout: Locator;
    readonly resetAppState: Locator;

    constructor(page: Page) {
    super(page);

    this.menuButton = page.locator('#react-burger-menu-btn');
    this.closeButton = page.locator('#react-burger-cross-btn');

    this.allItems = page.getByTestId('inventory-sidebar-link');
    this.about = page.getByTestId('about-sidebar-link');
    this.logout = page.getByTestId('logout-sidebar-link');
    this.resetAppState = page.getByTestId('reset-sidebar-link');
}

    async openMenu() {
        await this.menuButton.click();
    }

    async closeMenu() {
        await this.closeButton.click();
    }

    async clickAllItems() {
        await this.allItems.click();
    }

    async clickAbout() {
        await this.about.click();
    }

    async logoutUser() {
        await this.logout.click();
    }

    async resetApplicationState() {
        await this.resetAppState.click();
    }
}