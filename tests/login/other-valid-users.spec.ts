import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { otherValidUsers } from '../../data/users';

for (const user of otherValidUsers) {
    test(`${user.name} should log in successfully`, async ({ page }) => {
        const username = user.username;
        const password = process.env.PASSWORD;

        if (!username) {
            throw new Error(`Username is missing or empty for ${user.name}`);
        }

        if (!password) {
            throw new Error('PASSWORD environment variable is missing or empty');
        }

        if (user.isSlow) {
            test.slow();
        }

        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await loginPage.login(username, password);

        await expect(page).toHaveURL('/inventory.html');

        const productsTitle = page.getByText('Products', { exact: true });
        await expect(productsTitle).toBeVisible();
    });
}
