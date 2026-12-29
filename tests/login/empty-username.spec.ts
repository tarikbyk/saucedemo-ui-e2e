import { test, expect } from '../../fixtures';
import { getRequiredEnv } from '../../utils/env';
import { loginErrorMessages } from '../../data/errorMessages';

test('should display an error message when username is empty', async ({ page, loginPage }) => {
    const password = getRequiredEnv('PASSWORD');

    await loginPage.enterPassword(password);

    await expect(loginPage.usernameInput).toBeEmpty();
    await expect(loginPage.passwordInput).not.toBeEmpty();

    await loginPage.clickLogin();

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.usernameRequired);
    await expect(page).toHaveURL('/');
});
