import { test, expect } from '../../fixtures';
import { getRequiredEnv } from '../../utils/env';
import { loginErrorMessages } from '../../data/errorMessages';

test('should display an error message when password is empty', async ({ page, loginPage }) => {
    const username = getRequiredEnv('STANDARD_USER');

    await loginPage.enterUsername(username);

    await expect(loginPage.usernameInput).toHaveValue(username);
    await expect(loginPage.passwordInput).toBeEmpty();

    await loginPage.clickLogin();

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.passwordRequired);
    await expect(page).toHaveURL('/');
});
