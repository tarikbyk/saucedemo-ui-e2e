import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Standard user should log in successfully', async ({ page }) => {
    const username = process.env.STANDARD_USER;
    const password = process.env.PASSWORD;

    if (!username) {
        throw new Error('STANDARD_USER environment variable is missing or empty');
    }

    if (!password) {
        throw new Error('PASSWORD environment variable is missing or empty');
    }

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.enterUsername(username);
    await expect(loginPage.usernameInput).toHaveValue(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLogin();

    await expect(page).toHaveURL('/inventory.html');
    const productsTitle = page.getByText('Products', { exact: true });
    await expect(productsTitle).toBeVisible();

    const inventoryItems = page.locator('[data-test="inventory-item"]');
    const expectedProductCount = 6;

    await expect(inventoryItems).toHaveCount(expectedProductCount);

    for (let i = 0; i < expectedProductCount; i++) {
        await expect(inventoryItems.nth(i)).toBeVisible();
    }

    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveCount(0);
});
