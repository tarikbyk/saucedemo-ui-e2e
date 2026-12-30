import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should remove a product from the inventory page and keep the remaining product in the cart', async ({ page, loggedIn, cartPage }) => {
    const productToRemove = products.backpack;
    const remainingProduct = products.bikeLight;

    await loggedIn.addProductToCart(productToRemove.name);
    await loggedIn.addProductToCart(remainingProduct.name);

    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.removeProductFromCart(productToRemove.name);

    await expect(loggedIn.cartBadge).toHaveText('1');

    await expect(loggedIn.getAddToCartButton(productToRemove.name)).toBeVisible();
    await expect(loggedIn.getRemoveButton(productToRemove.name)).toBeHidden();

    await expect(loggedIn.getRemoveButton(remainingProduct.name)).toBeVisible();

    await loggedIn.openCart();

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
