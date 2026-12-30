import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should add a single product to the cart', async ({ page, authenticatedInventoryPage, cartPage }) => {
    const product = products.backpack;

    await expect(authenticatedInventoryPage.cartBadge).toHaveCount(0);
    await expect(authenticatedInventoryPage.getAddToCartButton(product.name)).toBeVisible();

    await authenticatedInventoryPage.addProductToCart(product.name);

    await expect(authenticatedInventoryPage.getRemoveButton(product.name)).toBeVisible();
    await expect(authenticatedInventoryPage.getAddToCartButton(product.name)).toBeHidden();

    await expect(authenticatedInventoryPage.cartBadge).toBeVisible();
    await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.getCartItem(product.name)).toBeVisible();
    await expect(cartPage.getProductPrice(product.name)).toHaveText(`$${product.price.toFixed(2)}`);
    await expect(cartPage.getProductQuantity(product.name)).toHaveText('1');
});
