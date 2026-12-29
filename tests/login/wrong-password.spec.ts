import { test, expect } from '../../fixtures';
import { getRequiredEnv } from '../../utils/env';
import { loginErrorMessages } from '../../data/errorMessages';

test('should display an error message when logging in with a wrong password', async ({ page, loginPage }) => {
    const username = getRequiredEnv('STANDARD_USER');
    const wrongPassword = 'wrongpassword';

    await loginPage.enterUsername(username);
    await loginPage.enterPassword(wrongPassword);

    await expect(loginPage.usernameInput).toHaveValue(username);
    await expect(loginPage.passwordInput).toHaveValue(wrongPassword);

    await loginPage.clickLogin();

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.invalidCredentials);
    await expect(page).toHaveURL('/');
});
