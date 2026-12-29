import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginErrorMessages } from '../../data/errorMessages';

test('should display an error message when username is empty', async ({ page }) => {
    const password = process.env.PASSWORD;

    if(!password) {
        throw new Error('PASSWORD environment variable is missing or empty');
    }

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.enterPassword(password);

    await expect(loginPage.usernameInput).toBeEmpty();
    await expect(loginPage.passwordInput).not.toBeEmpty();

    await loginPage.clickLogin();

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.usernameRequired);
    await expect(page).toHaveURL('/');
});
