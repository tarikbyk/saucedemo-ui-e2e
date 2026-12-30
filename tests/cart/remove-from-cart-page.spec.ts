import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should remove a product from the cart page and update the inventory', async ({ page, loggedIn, cartPage }) => {
    const productToRemove = products.backpack;
    const remainingProduct = products.bikeLight;

    await loggedIn.addProductToCart(productToRemove.name);
    await loggedIn.addProductToCart(remainingProduct.name);

    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.openCart();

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
    await expect(loggedIn.productsTitle).toBeVisible();

    await expect(loggedIn.cartBadge).toHaveText('1');
    await expect(loggedIn.getAddToCartButton(productToRemove.name)).toBeVisible();
    await expect(loggedIn.getRemoveButton(remainingProduct.name)).toBeVisible();
});
