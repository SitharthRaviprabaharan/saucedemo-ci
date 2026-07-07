import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { FooterComponent } from '../../pages/FooterComponent';
import { loginData } from '../../test-data/loginData';

test.describe('Footer', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.standardUser.username,
            loginData.standardUser.password
        );

    });

    test('@smoke Footer is displayed', async ({ page }) => {

        const footer = new FooterComponent(page);

        await expect(footer.footerText).toBeVisible();

    });

    test('@sanity Twitter icon is displayed', async ({ page }) => {

        const footer = new FooterComponent(page);

        await expect(footer.twitter).toBeVisible();

    });

    test('@sanity Facebook icon is displayed', async ({ page }) => {

        const footer = new FooterComponent(page);

        await expect(footer.facebook).toBeVisible();

    });

    test('@sanity LinkedIn icon is displayed', async ({ page }) => {

        const footer = new FooterComponent(page);

        await expect(footer.linkedIn).toBeVisible();

    });

    test('@regression Footer copyright is displayed', async ({ page }) => {

        const footer = new FooterComponent(page);

        await expect(footer.footerText)
            .toContainText('Sauce Labs');

    });

    test('@regression Twitter link is correct', async ({ page }) => {

        const footer = new FooterComponent(page);

        await expect(footer.twitter)
            .toHaveAttribute('href', 'https://twitter.com/saucelabs');

    });

    test('@regression Facebook link is correct', async ({ page }) => {

        const footer = new FooterComponent(page);

        await expect(footer.facebook)
            .toHaveAttribute('href', 'https://www.facebook.com/saucelabs');

    });

    test('@regression LinkedIn link is correct', async ({ page }) => {

        const footer = new FooterComponent(page);

        await expect(footer.linkedIn)
            .toHaveAttribute(
                'href',
                'https://www.linkedin.com/company/sauce-labs/'
            );

    });

});