import { test, expect } from '../../fixtures';
import { products } from '../../data/products';
import { getRequiredEnv } from '../../utils/env';

const loginScenarios = [
    {
        name: 'the same user',
        usernameKey: 'STANDARD_USER',
    },
    {
        name: 'a different user',
        usernameKey: 'VISUAL_USER',
    },
] as const;

for (const scenario of loginScenarios) {
    test(`should reproduce cart persistence after logout and login with ${scenario.name}`, {
        tag: '@known-bug',
        annotation: {
            type: 'bug',
            description: 'QA-47: Cart items persist after logout and login',
        },
    }, async ({
        page,
        loginPage,
        authenticatedInventoryPage,
        cartPage,
    }) => {

        const product = products.backpack;
        const standardUsername = getRequiredEnv('STANDARD_USER');
        const username = getRequiredEnv(scenario.usernameKey);
        const password = getRequiredEnv('PASSWORD');

        if (scenario.usernameKey !== 'STANDARD_USER' && username === standardUsername) {
            throw new Error(
                `${scenario.usernameKey} must be different from STANDARD_USER`
            );
        }

        await expect(authenticatedInventoryPage.cartBadge).toHaveCount(0);

        await authenticatedInventoryPage.addProductToCart(product.name);

        await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');
        await expect(authenticatedInventoryPage.getRemoveButton(product.name))
            .toBeVisible();

        await authenticatedInventoryPage.logout();

        await expect(page).toHaveURL('/');
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();

        await loginPage.login(username, password);

        await expect(page).toHaveURL('/inventory.html');
        await expect(authenticatedInventoryPage.productsTitle).toBeVisible();

        await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');

        await authenticatedInventoryPage.openCart();

        await expect(page).toHaveURL('/cart.html');
        await expect(cartPage.cartTitle).toBeVisible();
        await expect(cartPage.cartItems).toHaveCount(1);

        await expect(cartPage.getCartItem(product.name)).toBeVisible();
        await expect(cartPage.getProductQuantity(product.name)).toHaveText('1');
    });
}
