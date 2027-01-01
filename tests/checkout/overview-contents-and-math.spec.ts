import { test, expect } from '../../fixtures';
import { checkoutProducts } from '../../data/products';
import { calculateOrderTotals, formatCurrency } from '../../utils/orderTotals';
import { checkoutOverviewInformation } from '../../data/checkoutData';

test('should display the correct products, quantities and prices on the checkout overview page', async ({
    checkoutOverviewWithMultipleProducts,
}) => {
    const overview = checkoutOverviewWithMultipleProducts;

    await expect(overview.overviewItems).toHaveCount(checkoutProducts.length);
    await expect(overview.cartBadge).toHaveText(String(checkoutProducts.length));

    for (const product of checkoutProducts) {
        await expect(overview.getOverviewItem(product.name))
            .toBeVisible();

        await expect(overview.getProductQuantity(product.name))
            .toHaveText('1');

        await expect(overview.getProductPrice(product.name))
            .toHaveText(formatCurrency(product.price));

        await expect(overview.getProductDescription(product.name))
            .toBeVisible();

        await expect(overview.getProductDescription(product.name))
            .toHaveText(/\S/);
    }
});

test('should display the correct payment and shipping information', async ({
    checkoutOverviewWithMultipleProducts,
}) => {
    const overview = checkoutOverviewWithMultipleProducts;

    await expect(overview.paymentInformation).toBeVisible();

    await expect(overview.paymentInformation)
        .toHaveText(checkoutOverviewInformation.paymentInformation);

    await expect(overview.shippingInformation).toBeVisible();

    await expect(overview.shippingInformation)
        .toHaveText(checkoutOverviewInformation.shippingInformation);
});

test('should calculate the correct item total for multiple products', async ({
    checkoutOverviewWithMultipleProducts,
}) => {
    const overview = checkoutOverviewWithMultipleProducts;
    const totals = calculateOrderTotals(checkoutProducts);

    await expect(overview.itemTotal).toBeVisible();

    await expect(overview.itemTotal)
        .toHaveText(`Item total: ${formatCurrency(totals.itemTotal)}`);
});

test('should calculate and round the tax correctly for multiple products', async ({
    checkoutOverviewWithMultipleProducts,
}) => {
    const overview = checkoutOverviewWithMultipleProducts;
    const totals = calculateOrderTotals(checkoutProducts);

    await expect(overview.tax).toBeVisible();

    await expect(overview.tax)
        .toHaveText(`Tax: ${formatCurrency(totals.tax)}`);
});

test('should calculate the correct order total including tax', async ({
    checkoutOverviewWithMultipleProducts,
}) => {
    const overview = checkoutOverviewWithMultipleProducts;
    const totals = calculateOrderTotals(checkoutProducts);

    await expect(overview.total).toBeVisible();

    await expect(overview.total)
        .toHaveText(`Total: ${formatCurrency(totals.total)}`);
});
