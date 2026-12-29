import { test, expect } from '../../fixtures';
import { getRequiredEnv } from '../../utils/env';
import { loginErrorMessages } from '../../data/errorMessages';

test('should display an error message when username is invalid', async ({ page, loginPage }) => {
    const invalidUsername = 'invalid_user';
    const password = getRequiredEnv('PASSWORD');

    await loginPage.enterUsername(invalidUsername);
    await loginPage.enterPassword(password);

    await expect(loginPage.usernameInput).toHaveValue(invalidUsername);
    await expect(loginPage.passwordInput).not.toBeEmpty();

    await loginPage.clickLogin();

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.invalidCredentials);
    await expect(page).toHaveURL('/');
});
