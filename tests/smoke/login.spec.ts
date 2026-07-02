import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginData } from '../../test-data/loginData';

test('@smoke @sanity Verify user can login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(loginData.standardUser.username, loginData.standardUser.password);
    
    await expect(page).toHaveURL(/inventory/);
});