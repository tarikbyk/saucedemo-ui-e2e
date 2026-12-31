import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { getRequiredEnv } from '../utils/env';
import { CartPage } from '../pages/CartPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CheckoutStepOnePage } from '../pages/CheckoutStepOnePage';

type Fixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutStepOnePage: CheckoutStepOnePage;
    productDetailsPage: ProductDetailsPage;
    authenticatedInventoryPage: InventoryPage;
};

export const test = base.extend<Fixtures>({

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await use(loginPage);
    },

    inventoryPage: async ({ page }, use) => {
        const inventoryPage = new InventoryPage(page);

        await use(inventoryPage);
    },

    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);

        await use(cartPage);
    },

    checkoutStepOnePage: async ({ page }, use) => {
        const checkoutStepOnePage = new CheckoutStepOnePage(page);

        await use(checkoutStepOnePage);
    },

    productDetailsPage: async ({ page }, use) => {
        const productDetailsPage = new ProductDetailsPage(page);

        await use(productDetailsPage);
    },

    authenticatedInventoryPage: async ({ page, loginPage, inventoryPage }, use) => {
        const username = getRequiredEnv('STANDARD_USER');
        const password = getRequiredEnv('PASSWORD');

        await loginPage.login(username, password);

        await expect(page).toHaveURL('/inventory.html');
        await expect(inventoryPage.productsTitle).toBeVisible();

        await use(inventoryPage);
    },
});

export { expect };
