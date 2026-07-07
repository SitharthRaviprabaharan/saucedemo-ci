import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { MenuPage } from '../../pages/MenuPage';
import { loginData } from '../../test-data/loginData';

test.describe('Hamburger Menu', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.standardUser.username,
            loginData.standardUser.password
        );

    });

    test('@smoke Menu opens successfully', async ({ page }) => {

        const menu = new MenuPage(page);

        await menu.openMenu();

        await expect(menu.allItems).toBeVisible();
        await expect(menu.about).toBeVisible();
        await expect(menu.logout).toBeVisible();
        await expect(menu.resetAppState).toBeVisible();

    });

    test('@sanity Menu closes successfully', async ({ page }) => {

        const menu = new MenuPage(page);

        await menu.openMenu();

        await menu.closeMenu();

        await expect(menu.allItems).toBeHidden();

    });

    test('@regression All Items navigates to inventory', async ({ page }) => {

        const menu = new MenuPage(page);

        await menu.openMenu();

        await menu.clickAllItems();

        await expect(page).toHaveURL(/inventory/);

    });

    test('@regression About redirects successfully', async ({ page }) => {

        const menu = new MenuPage(page);

        await menu.openMenu();

        await menu.clickAbout();

        await expect(page).toHaveURL(/saucelabs/);

    });

    test('@smoke Logout redirects to login', async ({ page }) => {

        const menu = new MenuPage(page);

        await menu.openMenu();

        await menu.logoutUser();

        await expect(page).toHaveURL(/saucedemo/);

    });

    test('@regression Reset App State option is visible', async ({ page }) => {

        const menu = new MenuPage(page);

        await menu.openMenu();

        await expect(menu.resetAppState).toBeVisible();

    });

});