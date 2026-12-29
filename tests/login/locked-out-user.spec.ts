import { test, expect } from '../../fixtures';
import { getRequiredEnv } from '../../utils/env';
import { loginErrorMessages } from '../../data/errorMessages';

test('should prevent a locked out user from logging in', async ({ page, loginPage }) => {
    const username = getRequiredEnv('LOCKED_OUT_USER');
    const password = getRequiredEnv('PASSWORD');

    if (!username) {
        throw new Error('LOCKED_OUT_USER environment variable is missing or empty');
    }

    if (!password) {
        throw new Error('PASSWORD environment variable is missing or empty');
    }

    await loginPage.login(username, password);

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.lockedOutUser);
    await expect(page).toHaveURL('/');
});
