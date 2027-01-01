import { test, expect } from '../../fixtures';
import { otherValidUsers } from '../../data/users';
import { getRequiredEnv } from '../../utils/env';

for (const user of otherValidUsers) {
    test(`${user.name} should log in successfully`, async ({ page, loginPage, inventoryPage }) => {
        const username = getRequiredEnv(user.usernameKey);
        const password = getRequiredEnv('PASSWORD');

        if (user.isSlow) {
            test.slow();
        }

        await loginPage.login(username, password);

        await expect(page).toHaveURL('/inventory.html');
        await expect(inventoryPage.productsTitle).toBeVisible({
            timeout: user.isSlow ? 15000 : undefined,
        });
    });
}
