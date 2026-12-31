import { test, expect } from '../../fixtures';

test('should display an empty cart when no products have been added', async ({
    page,
    authenticatedInventoryPage,
    cartPage,
}) => {
    await expect(authenticatedInventoryPage.cartBadge).toHaveCount(0);

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();

    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);

    await expect(cartPage.quantityLabel).toBeVisible();
    await expect(cartPage.descriptionLabel).toBeVisible();

    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.continueShoppingButton).toBeEnabled();
});

test('should reproduce checkout access with an empty cart', {
    tag: '@known-bug',
    annotation: {
        type: 'bug',
        description: 'QA-46: Checkout can be started with an empty cart',
    },
}, async ({
    page,
    authenticatedInventoryPage,
    cartPage,
    checkoutStepOnePage,
}) => {
    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();

    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);

    await expect(cartPage.checkoutButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeEnabled();

    await cartPage.checkout();

    await expect(page).toHaveURL('/checkout-step-one.html');
    await expect(checkoutStepOnePage.checkoutTitle).toBeVisible();
});
