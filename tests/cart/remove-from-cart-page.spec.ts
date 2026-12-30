import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should remove a product from the cart page and update the inventory', async ({ page, authenticatedInventoryPage, cartPage }) => {
    const productToRemove = products.backpack;
    const remainingProduct = products.bikeLight;

    await authenticatedInventoryPage.addProductToCart(productToRemove.name);
    await authenticatedInventoryPage.addProductToCart(remainingProduct.name);

    await expect(authenticatedInventoryPage.cartBadge).toHaveText('2');

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(2);

    await cartPage.removeProduct(productToRemove.name);

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartBadge).toHaveText('1');

    await expect(cartPage.getCartItem(productToRemove.name)).toHaveCount(0);
    await expect(cartPage.getCartItem(remainingProduct.name)).toBeVisible();

    await cartPage.continueShopping();

    await expect(page).toHaveURL('/inventory.html');
    await expect(authenticatedInventoryPage.productsTitle).toBeVisible();

    await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');
    await expect(authenticatedInventoryPage.getAddToCartButton(productToRemove.name)).toBeVisible();
    await expect(authenticatedInventoryPage.getRemoveButton(remainingProduct.name)).toBeVisible();
});
