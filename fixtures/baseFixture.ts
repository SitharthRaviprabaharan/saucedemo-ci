import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { MenuPage } from '../pages/MenuPage';
import { FooterComponent } from '../pages/FooterComponent';

type Pages = {

    loginPage: LoginPage;

    inventoryPage: InventoryPage;

    cartPage: CartPage;

    checkoutInformationPage: CheckoutInformationPage;

    checkoutOverviewPage: CheckoutOverviewPage;

    checkoutCompletePage: CheckoutCompletePage;

    menuPage: MenuPage;

    footerComponent: FooterComponent;

};

export const test = base.extend<Pages>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    checkoutInformationPage: async ({ page }, use) => {
        await use(new CheckoutInformationPage(page));
    },

    checkoutOverviewPage: async ({ page }, use) => {
        await use(new CheckoutOverviewPage(page));
    },

    checkoutCompletePage: async ({ page }, use) => {
        await use(new CheckoutCompletePage(page));
    },

    menuPage: async ({ page }, use) => {
        await use(new MenuPage(page));
    },

    footerComponent: async ({ page }, use) => {
        await use(new FooterComponent(page));
    }

});

export { expect };