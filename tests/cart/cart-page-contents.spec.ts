import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should display the correct product details and controls on the cart page', async ({
    page,
    authenticatedInventoryPage,
    cartPage,
}) => {
    const product = products.backpack;

    await authenticatedInventoryPage.addProductToCart(product.name);
    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();

    await expect(cartPage.quantityLabel).toBeVisible();
    await expect(cartPage.descriptionLabel).toBeVisible();

    await expect(cartPage.cartBadge).toHaveText('1');
    await expect(cartPage.cartItems).toHaveCount(1);

    await expect(cartPage.getProductName(product.name)).toBeVisible();
    await expect(cartPage.getProductName(product.name)).toHaveText(product.name);

    await expect(cartPage.getProductDescription(product.name)).toBeVisible();
    await expect(cartPage.getProductDescription(product.name)).toHaveText(product.description);

    await expect(cartPage.getProductPrice(product.name))
        .toHaveText(`$${product.price.toFixed(2)}`);

    await expect(cartPage.getProductQuantity(product.name)).toHaveText('1');

    await expect(cartPage.getRemoveButton(product.name)).toBeVisible();
    await expect(cartPage.getRemoveButton(product.name)).toBeEnabled();

    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.continueShoppingButton).toBeEnabled();

    await expect(cartPage.checkoutButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeEnabled();
});
