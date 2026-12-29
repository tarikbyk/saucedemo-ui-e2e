import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginErrorMessages } from '../../data/errorMessages';

test('should display an error message when username is invalid', async ({ page }) => {
    const invalidUsername = 'invalid_user';
    const password = process.env.PASSWORD;

    if(!password) {
        throw new Error('PASSWORD environment variable is missing or empty');
    }

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.enterUsername(invalidUsername);
    await loginPage.enterPassword(password);

    await expect(loginPage.usernameInput).toHaveValue(invalidUsername);
    await expect(loginPage.passwordInput).not.toBeEmpty();

    await loginPage.clickLogin();

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.invalidCredentials);
    await expect(page).toHaveURL('/');
});
