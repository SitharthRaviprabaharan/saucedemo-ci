import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutInformationPage } from '../../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../../pages/CheckoutCompletePage';
import { checkoutData } from '../../constants/checkoutData';
import { loginData } from '../../test-data/loginData';
import { PRODUCTS } from '../../constants/products';

test.describe('Checkout', () => {

  test.beforeEach(async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutInformationPage(page);

    await loginPage.navigate();

    await loginPage.login(
      loginData.standardUser.username,
      loginData.standardUser.password
    );

    await inventoryPage.addToCart(PRODUCTS.backpack);

    await inventoryPage.openCart();

    await cartPage.proceedToCheckout();

    await checkoutPage.checkout(
      checkoutData.valid.firstName,
      checkoutData.valid.lastName,
      checkoutData.valid.postalCode
    );

  });

  test('@smoke User can navigate to checkout information page', async ({ page }) => {

    await expect(page).toHaveURL(/checkout-step-two/);

  });

  test('@smoke @sanity Checkout overview page loads successfully', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    await expect(overviewPage.pageTitle).toHaveText('Checkout: Overview');

    await expect(overviewPage.inventoryItems).toHaveCount(1);

  });

  test('@regression Item total is displayed correctly', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    expect(await overviewPage.getItemTotal()).toBe(29.99);

  });

  test('@regression Tax is displayed correctly', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    expect(await overviewPage.getTax()).toBe(2.40);

  });

  test('@regression Total amount is displayed correctly', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    expect(await overviewPage.getTotal()).toBe(32.39);

  });

  test('@regression Payment information is displayed', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    await expect(overviewPage.paymentInformation).toContainText('SauceCard');

  });

  test('@regression Shipping information is displayed', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    await expect(overviewPage.shippingInformation).toContainText('Free Pony Express Delivery');

  });

  test('@regression Product name is displayed correctly', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    await expect(overviewPage.itemNames.first()).toHaveText(PRODUCTS.backpack);

  });

  test('@regression Product price is displayed correctly', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    await expect(overviewPage.itemPrices.first()).toHaveText('$29.99');

  });

  test('@regression Cancel returns to inventory page', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    await overviewPage.cancelCheckout();

    await expect(page).toHaveURL(/inventory/);

  });

  test('@smoke @regression Finish completes checkout', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);

    await overviewPage.finishCheckout();

    await expect(page).toHaveURL(/checkout-complete/);

  });

  test('@smoke Checkout completes successfully', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await overviewPage.finishCheckout();

    await expect(completePage.pageTitle).toHaveText('Checkout: Complete!');
});

test('@sanity Thank you message is displayed', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await overviewPage.finishCheckout();

    await expect(completePage.completeHeader).toHaveText('Thank you for your order!');
});

test('@regression Order confirmation text is displayed', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await overviewPage.finishCheckout();

    await expect(completePage.completeText)
        .toContainText('Your order has been dispatched');
});

test('@regression Pony Express image is displayed', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await overviewPage.finishCheckout();

    await expect(completePage.completeImage).toBeVisible();
});

test('@regression Back Home button is displayed', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await overviewPage.finishCheckout();

    await expect(completePage.backHomeButton).toBeVisible();
});

test('@smoke @regression Back Home navigates to inventory', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await overviewPage.finishCheckout();

    await completePage.backHome();

    await expect(page).toHaveURL(/inventory/);
});

test('@regression Checkout complete page title is displayed', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await overviewPage.finishCheckout();

    await expect(completePage.pageTitle).toHaveText('Checkout: Complete!');
});

test('@regression Complete page displays all success elements', async ({ page }) => {

    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await overviewPage.finishCheckout();

    await expect(completePage.completeHeader).toBeVisible();
    await expect(completePage.completeText).toBeVisible();
    await expect(completePage.completeImage).toBeVisible();
    await expect(completePage.backHomeButton).toBeVisible();
});

});