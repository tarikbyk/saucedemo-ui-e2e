import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should remove a product from the inventory page and keep the remaining product in the cart', async ({ page, authenticatedInventoryPage, cartPage }) => {
    const productToRemove = products.backpack;
    const remainingProduct = products.bikeLight;

    await authenticatedInventoryPage.addProductToCart(productToRemove.name);
    await authenticatedInventoryPage.addProductToCart(remainingProduct.name);

    await expect(authenticatedInventoryPage.cartBadge).toHaveText('2');

    await authenticatedInventoryPage.removeProductFromCart(productToRemove.name);

    await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');

    await expect(authenticatedInventoryPage.getAddToCartButton(productToRemove.name)).toBeVisible();
    await expect(authenticatedInventoryPage.getRemoveButton(productToRemove.name)).toBeHidden();

    await expect(authenticatedInventoryPage.getRemoveButton(remainingProduct.name)).toBeVisible();

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(1);

    await expect(cartPage.getCartItem(productToRemove.name)).toHaveCount(0);
    await expect(cartPage.getCartItem(remainingProduct.name)).toBeVisible();

    await expect(cartPage.getProductPrice(remainingProduct.name))
        .toHaveText(`$${remainingProduct.price.toFixed(2)}`);

    await expect(cartPage.getProductQuantity(remainingProduct.name))
        .toHaveText('1');
});
