import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should add multiple products to the cart', async ({ page, authenticatedInventoryPage, cartPage }) => {
    const selectedProducts = [
        products.backpack,
        products.bikeLight,
        products.boltTShirt,
    ];

    await expect(authenticatedInventoryPage.cartBadge).toHaveCount(0);

    for (const [index, product] of selectedProducts.entries()) {
        await authenticatedInventoryPage.addProductToCart(product.name);

        await expect(authenticatedInventoryPage.getRemoveButton(product.name)).toBeVisible();
        await expect(authenticatedInventoryPage.cartBadge).toBeVisible();
        await expect(authenticatedInventoryPage.cartBadge).toHaveText(String(index + 1));
    }

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(selectedProducts.length);

    for (const product of selectedProducts) {
        await expect(cartPage.getCartItem(product.name)).toBeVisible();
        await expect(cartPage.getProductPrice(product.name)).toHaveText(`$${product.price.toFixed(2)}`);
        await expect(cartPage.getProductQuantity(product.name)).toHaveText('1');
    }
});
