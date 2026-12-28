import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginErrorMessages } from '../../data/errorMessages';

test('should display an error message when logging in with a wrong password', async ({ page }) => {
    const username = process.env.STANDARD_USER;
    const wrongPassword = 'wrongpassword';

    if (!username) {
        throw new Error('STANDARD_USER environment variable is missing or empty');
    }

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.enterUsername(username);
    await loginPage.enterPassword(wrongPassword);

    await expect(loginPage.usernameInput).toHaveValue(username);
    await expect(loginPage.passwordInput).toHaveValue(wrongPassword);

    await loginPage.clickLogin();

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.invalidCredentials);
    await expect(page).toHaveURL('/');
});
