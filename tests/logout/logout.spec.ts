import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { MenuPage } from '../../pages/MenuPage';
import { loginData } from '../../test-data/loginData';

test.describe('Logout', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.standardUser.username,
            loginData.standardUser.password
        );

    });

    test('@smoke @sanity User can logout successfully', async ({ page }) => {

        const menu = new MenuPage(page);

        await menu.openMenu();
        await menu.logoutUser();

        await expect(page).toHaveURL('/');

    });

    test('@regression Login page is displayed after logout', async ({ page }) => {

        const menu = new MenuPage(page);
        const loginPage = new LoginPage(page);

        await menu.openMenu();
        await menu.logoutUser();

        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();

    });

    test('@regression Logged out user cannot access inventory using browser back', async ({ page }) => {

        const menu = new MenuPage(page);

        await menu.openMenu();
        await menu.logoutUser();

        await page.goBack();

        await expect(page).toHaveURL('/');

    });

});