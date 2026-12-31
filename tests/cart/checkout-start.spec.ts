import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should navigate to the checkout information page from the cart', async ({
    page,
    authenticatedInventoryPage,
    cartPage,
    checkoutStepOnePage,
}) => {
    const product = products.backpack;

    await authenticatedInventoryPage.addProductToCart(product.name);
    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.getCartItem(product.name)).toBeVisible();

    await cartPage.checkout();

    await expect(page).toHaveURL('/checkout-step-one.html');
    await expect(checkoutStepOnePage.checkoutTitle).toBeVisible();

    await expect(checkoutStepOnePage.firstNameInput).toBeVisible();
    await expect(checkoutStepOnePage.firstNameInput).toBeEditable();

    await expect(checkoutStepOnePage.lastNameInput).toBeVisible();
    await expect(checkoutStepOnePage.lastNameInput).toBeEditable();

    await expect(checkoutStepOnePage.postalCodeInput).toBeVisible();
    await expect(checkoutStepOnePage.postalCodeInput).toBeEditable();

    await expect(checkoutStepOnePage.continueButton).toBeVisible();
    await expect(checkoutStepOnePage.continueButton).toBeEnabled();

    await expect(checkoutStepOnePage.cancelButton).toBeVisible();
    await expect(checkoutStepOnePage.cancelButton).toBeEnabled();

    await expect(checkoutStepOnePage.cartBadge).toBeVisible();
    await expect(checkoutStepOnePage.cartBadge).toHaveText('1');
});
