import { test, expect } from '../../fixtures';
import { checkoutProducts } from '../../data/products';
import { checkoutCompleteInformation } from '../../data/checkoutData';
import { calculateOrderTotals, formatCurrency } from '../../utils/orderTotals';

test('should complete an order with multiple products and clear all cart items', async ({
    page,
    checkoutOverviewWithMultipleProducts,
    checkoutCompletePage,
    inventoryPage,
    cartPage,
}) => {
    const overview = checkoutOverviewWithMultipleProducts;
    const totals = calculateOrderTotals(checkoutProducts);

    await expect(overview.overviewItems)
        .toHaveCount(checkoutProducts.length);

    await expect(overview.cartBadge)
        .toHaveText(String(checkoutProducts.length));

    for (const product of checkoutProducts) {
        await expect(overview.getOverviewItem(product.name))
            .toBeVisible();
    }

    await expect(overview.total)
        .toHaveText(`Total: ${formatCurrency(totals.total)}`);

    await overview.clickFinish();

    await expect(page).toHaveURL('/checkout-complete.html');

    await expect(checkoutCompletePage.completeTitle)
        .toHaveText(checkoutCompleteInformation.title);

    await expect(checkoutCompletePage.confirmationHeader)
        .toBeVisible();

    await expect(checkoutCompletePage.confirmationHeader)
        .toHaveText(checkoutCompleteInformation.header);

    await expect(checkoutCompletePage.cartBadge).toHaveCount(0);

    await checkoutCompletePage.clickBackHome();

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.productsTitle).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    for (const product of checkoutProducts) {
        await expect(inventoryPage.getAddToCartButton(product.name))
            .toBeVisible();

        await expect(inventoryPage.getRemoveButton(product.name))
            .toHaveCount(0);
    }

    await inventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
});
