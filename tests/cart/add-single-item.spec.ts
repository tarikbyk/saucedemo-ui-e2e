import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should add a single product to the cart', async ({ page, loggedIn, cartPage }) => {
    const product = products.backpack;

    await expect(loggedIn.cartBadge).toHaveCount(0);
    await expect(loggedIn.getAddToCartButton(product.name)).toBeVisible();

    await loggedIn.addProductToCart(product.name);

    await expect(loggedIn.getRemoveButton(product.name)).toBeVisible();
    await expect(loggedIn.getAddToCartButton(product.name)).toBeHidden();

    await expect(loggedIn.cartBadge).toBeVisible();
    await expect(loggedIn.cartBadge).toHaveText('1');

    await loggedIn.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.getCartItem(product.name)).toBeVisible();
    await expect(cartPage.getProductPrice(product.name)).toHaveText(`$${product.price.toFixed(2)}`);
    await expect(cartPage.getProductQuantity(product.name)).toHaveText('1');
});
