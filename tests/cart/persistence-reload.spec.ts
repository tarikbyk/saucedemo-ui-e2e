import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should preserve cart items after reloading the inventory and cart pages', async ({
    page,
    authenticatedInventoryPage,
    cartPage,
}) => {
    const selectedProducts = [
        products.backpack,
        products.bikeLight,
    ];

    await expect(authenticatedInventoryPage.cartBadge).toHaveCount(0);

    for (const product of selectedProducts) {
        await authenticatedInventoryPage.addProductToCart(product.name);
    }

    await expect(authenticatedInventoryPage.cartBadge)
        .toHaveText(String(selectedProducts.length));

    await page.reload();

    await expect(page).toHaveURL('/inventory.html');
    await expect(authenticatedInventoryPage.productsTitle).toBeVisible();

    await expect(authenticatedInventoryPage.cartBadge)
        .toHaveText(String(selectedProducts.length));

    for (const product of selectedProducts) {
        await expect(authenticatedInventoryPage.getRemoveButton(product.name))
            .toBeVisible();
    }

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(selectedProducts.length);

    await page.reload();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(selectedProducts.length);
    await expect(cartPage.cartBadge).toHaveText(String(selectedProducts.length));

    for (const product of selectedProducts) {
        await expect(cartPage.getCartItem(product.name)).toBeVisible();

        await expect(cartPage.getProductPrice(product.name))
            .toHaveText(`$${product.price.toFixed(2)}`);

        await expect(cartPage.getProductQuantity(product.name))
            .toHaveText('1');
    }
});
