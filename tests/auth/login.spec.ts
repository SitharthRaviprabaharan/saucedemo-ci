import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginData } from '../../test-data/loginData';
import { ERROR_MESSAGES } from '../../constants/errorMessages';

test.describe('Authentication - Login', () => {

    test('@smoke @sanity Login page loads successfully', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.verifyLoginPageLoaded();

    });

    test('@smoke @sanity Standard user can login successfully', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.standardUser.username,
            loginData.standardUser.password
        );

        await expect(page).toHaveURL(/inventory/);

    });

    test('@regression Locked out user cannot login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.lockedUser.username,
            loginData.lockedUser.password
        );

        await loginPage.verifyErrorMessage(ERROR_MESSAGES.lockedOut);

    });

    test('@regression Invalid username and password shows error', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.invalidUser.username,
            loginData.invalidUser.password
        );

        await loginPage.verifyErrorMessage(ERROR_MESSAGES.invalidCredentials);

    });

    test('@regression Empty username displays validation message', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            '',
            loginData.standardUser.password
        );

        await loginPage.verifyErrorMessage(ERROR_MESSAGES.missingUsername);

    });

    test('@regression Empty password displays validation message', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.standardUser.username,
            ''
        );

        await loginPage.verifyErrorMessage(ERROR_MESSAGES.missingPassword);

    });

    test('@regression Empty username and password displays username validation first', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login('', '');

        await loginPage.verifyErrorMessage(ERROR_MESSAGES.missingUsername);

    });

    test('@regression Username is case sensitive', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            'Standard_User',
            loginData.standardUser.password
        );

        await loginPage.verifyErrorMessage(ERROR_MESSAGES.invalidCredentials);

    });

});