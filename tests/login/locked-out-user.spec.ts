import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginErrorMessages } from '../../data/errorMessages';

test('should prevent a locked out user from logging in', async ({ page }) => {
    const username = process.env.LOCKED_OUT_USER;
    const password = process.env.PASSWORD;

    if (!username) {
        throw new Error('LOCKED_OUT_USER environment variable is missing or empty');
    }

    if (!password) {
        throw new Error('PASSWORD environment variable is missing or empty');
    }

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(username, password);

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.lockedOutUser);
    await expect(page).toHaveURL('/');
});
