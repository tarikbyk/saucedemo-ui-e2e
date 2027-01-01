import { test, expect } from '../../fixtures';
import { checkoutProducts } from '../../data/products';
import { formatCurrency } from '../../utils/orderTotals';

test('should return to inventory and preserve cart items when checkout is cancelled from the overview page', async ({
    page,
    checkoutOverviewWithMultipleProducts,
    inventoryPage,
    cartPage,
}) => {
    const overview = checkoutOverviewWithMultipleProducts;
    const expectedProductCount = checkoutProducts.length;

    await expect(overview.overviewItems)
        .toHaveCount(expectedProductCount);

    await expect(overview.cartBadge)
        .toHaveText(String(expectedProductCount));

    await expect(overview.cancelButton).toBeVisible();
    await expect(overview.cancelButton).toBeEnabled();

    await overview.clickCancel();

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.productsTitle).toBeVisible();

    await expect(inventoryPage.cartBadge)
        .toHaveText(String(expectedProductCount));

    for (const product of checkoutProducts) {
        await expect(inventoryPage.getRemoveButton(product.name))
            .toBeVisible();

        await expect(inventoryPage.getAddToCartButton(product.name))
            .toHaveCount(0);
    }

    await inventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();

    await expect(cartPage.cartItems)
        .toHaveCount(expectedProductCount);

    await expect(cartPage.cartBadge)
        .toHaveText(String(expectedProductCount));

    for (const product of checkoutProducts) {
        await expect(cartPage.getCartItem(product.name))
            .toBeVisible();

        await expect(cartPage.getProductQuantity(product.name))
            .toHaveText('1');

        await expect(cartPage.getProductPrice(product.name))
            .toHaveText(formatCurrency(product.price));
    }
});
