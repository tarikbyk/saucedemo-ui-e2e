import { test, expect } from '../../fixtures';
import { LoginPage } from '../../pages/LoginPage';
import { loginErrorMessages } from '../../data/errorMessages';

test('should redirect unauthenticated users to the login page when accessing inventory directly', async ({ page, inventoryPage  }) => {
    const loginPage = new LoginPage(page);

    await page.goto('/inventory.html');

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.inventoryAccessDenied);

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();

    await expect(inventoryPage.inventoryItems).toHaveCount(0);
});
