import { test, expect } from '../../fixtures';
import { getRequiredEnv } from '../../utils/env';

test('Standard user should log in successfully', async ({ page, loginPage, inventoryPage }) => {
    const username = getRequiredEnv('STANDARD_USER');
    const password = getRequiredEnv('PASSWORD');

    await loginPage.enterUsername(username);
    await expect(loginPage.usernameInput).toHaveValue(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLogin();

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.productsTitle).toBeVisible();

    const expectedProductCount = 6;

    await expect(inventoryPage.inventoryItems).toHaveCount(expectedProductCount);

    for (let i = 0; i < expectedProductCount; i++) {
        await expect(inventoryPage.inventoryItems.nth(i)).toBeVisible();
    }

    await expect(inventoryPage.cartBadge).toHaveCount(0);
});
