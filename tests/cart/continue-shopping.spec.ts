import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should preserve cart items when continuing shopping', async ({
    page,
    authenticatedInventoryPage,
    cartPage,
}) => {
    const firstProduct = products.backpack;
    const secondProduct = products.bikeLight;

    await authenticatedInventoryPage.addProductToCart(firstProduct.name);

    await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.getCartItem(firstProduct.name)).toBeVisible();

    await cartPage.continueShopping();

    await expect(page).toHaveURL('/inventory.html');
    await expect(authenticatedInventoryPage.productsTitle).toBeVisible();

    await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');

    await expect(authenticatedInventoryPage.getRemoveButton(firstProduct.name))
        .toBeVisible();

    await expect(authenticatedInventoryPage.getAddToCartButton(secondProduct.name))
        .toBeVisible();

    await authenticatedInventoryPage.addProductToCart(secondProduct.name);

    await expect(authenticatedInventoryPage.cartBadge).toHaveText('2');

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(2);

    await expect(cartPage.getCartItem(firstProduct.name)).toBeVisible();
    await expect(cartPage.getCartItem(secondProduct.name)).toBeVisible();
});
