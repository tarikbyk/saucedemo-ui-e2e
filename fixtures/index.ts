import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { getRequiredEnv } from '../utils/env';
import { CartPage } from '../pages/CartPage';
import { products, checkoutProducts } from '../data/products';
import { validCheckoutInformation } from '../data/checkoutData';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CheckoutStepOnePage } from '../pages/CheckoutStepOnePage';
import { CheckoutStepTwoPage } from '../pages/CheckoutStepTwoPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

type CheckoutUserKey = 'PROBLEM_USER' | 'ERROR_USER';

type Fixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutStepOnePage: CheckoutStepOnePage;
    productDetailsPage: ProductDetailsPage;
    authenticatedInventoryPage: InventoryPage;
    checkoutWithSingleProduct: CheckoutStepOnePage;
    checkoutStepTwoPage: CheckoutStepTwoPage;
    checkoutOverviewWithMultipleProducts: CheckoutStepTwoPage;
    checkoutCompletePage: CheckoutCompletePage;
    checkoutForUser: (
        usernameKey: CheckoutUserKey,
    ) => Promise<CheckoutStepOnePage>;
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

    checkoutStepTwoPage: async ({ page }, use) => {
        const checkoutStepTwoPage = new CheckoutStepTwoPage(page);

        await use(checkoutStepTwoPage);
    },

    checkoutCompletePage: async ({ page }, use) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await use(checkoutCompletePage);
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

    checkoutWithSingleProduct: async ({
        page,
        authenticatedInventoryPage,
        cartPage,
        checkoutStepOnePage,
    }, use) => {
        const product = products.backpack;

        await authenticatedInventoryPage.addProductToCart(product.name);
        await authenticatedInventoryPage.openCart();

        await expect(page).toHaveURL('/cart.html');
        await expect(cartPage.getCartItem(product.name)).toBeVisible();
        await expect(cartPage.cartItems).toHaveCount(1);

        await cartPage.checkout();

        await expect(page).toHaveURL('/checkout-step-one.html');
        await expect(checkoutStepOnePage.checkoutTitle).toBeVisible();

        await use(checkoutStepOnePage);
    },

    checkoutOverviewWithMultipleProducts: async ({
        page,
        authenticatedInventoryPage,
        cartPage,
        checkoutStepOnePage,
        checkoutStepTwoPage,
    }, use) => {
        for (const product of checkoutProducts) {
            await authenticatedInventoryPage.addProductToCart(product.name);
        }

        await authenticatedInventoryPage.openCart();

        await expect(page).toHaveURL('/cart.html');
        await expect(cartPage.cartItems).toHaveCount(checkoutProducts.length);

        for (const product of checkoutProducts) {
            await expect(cartPage.getCartItem(product.name)).toBeVisible();
        }

        await cartPage.checkout();

        await expect(page).toHaveURL('/checkout-step-one.html');
        await expect(checkoutStepOnePage.checkoutTitle).toBeVisible();

        await checkoutStepOnePage.fillCheckoutInformation(
            validCheckoutInformation,
        );

        await expect(checkoutStepOnePage.firstNameInput)
            .toHaveValue(validCheckoutInformation.firstName);

        await expect(checkoutStepOnePage.lastNameInput)
            .toHaveValue(validCheckoutInformation.lastName);

        await expect(checkoutStepOnePage.postalCodeInput)
            .toHaveValue(validCheckoutInformation.postalCode);

        await checkoutStepOnePage.clickContinue();

        await expect(page).toHaveURL('/checkout-step-two.html');
        await expect(checkoutStepTwoPage.overviewTitle).toBeVisible();

        await use(checkoutStepTwoPage);
    },

    checkoutForUser: async ({
        page,
        loginPage,
        inventoryPage,
        cartPage,
        checkoutStepOnePage,
    }, use) => {
        const startCheckout = async (
            usernameKey: CheckoutUserKey,
        ): Promise<CheckoutStepOnePage> => {
            const username = getRequiredEnv(usernameKey);
            const password = getRequiredEnv('PASSWORD');
            const product = products.backpack;

            await loginPage.login(username, password);

            await expect(page).toHaveURL('/inventory.html');
            await expect(inventoryPage.productsTitle).toBeVisible();

            await inventoryPage.addProductToCart(product.name);
            await inventoryPage.openCart();

            await expect(page).toHaveURL('/cart.html');
            await expect(cartPage.getCartItem(product.name))
                .toBeVisible();

            await cartPage.checkout();

            await expect(page).toHaveURL('/checkout-step-one.html');
            await expect(checkoutStepOnePage.checkoutTitle)
                .toBeVisible();

            return checkoutStepOnePage;
        };

        await use(startCheckout);
    },
});

export { expect };
