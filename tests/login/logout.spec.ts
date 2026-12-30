import { test, expect } from '../../fixtures';
import { getRequiredEnv } from '../../utils/env';
import { loginErrorMessages } from '../../data/errorMessages';

test('should log out successfully and prevent access to inventory', async ({ page, loginPage, inventoryPage }) => {
    const username = getRequiredEnv('STANDARD_USER');
    const password = getRequiredEnv('PASSWORD');

    await loginPage.login(username, password);

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.productsTitle).toBeVisible();

    await inventoryPage.logout();

    await expect(page).toHaveURL('/');
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();

    await page.goto('/inventory.html');

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.inventoryAccessDenied);
});
