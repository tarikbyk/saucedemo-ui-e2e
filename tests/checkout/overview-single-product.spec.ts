import { test, expect } from '../../fixtures';
import { products } from '../../data/products';
import { validCheckoutInformation } from '../../data/checkoutData';
import { calculateOrderTotals, formatCurrency } from '../../utils/orderTotals';

test('should display the correct checkout overview for a single product', async ({
    page,
    checkoutWithSingleProduct,
    checkoutStepTwoPage,
}) => {
    const product = products.backpack;
    const totals = calculateOrderTotals([product]);

    await checkoutWithSingleProduct.fillCheckoutInformation(
        validCheckoutInformation,
    );

    await checkoutWithSingleProduct.clickContinue();

    await expect(page).toHaveURL('/checkout-step-two.html');
    await expect(checkoutStepTwoPage.overviewTitle).toBeVisible();

    await expect(checkoutStepTwoPage.overviewItems).toHaveCount(1);
    await expect(checkoutStepTwoPage.cartBadge).toHaveText('1');

    await expect(checkoutStepTwoPage.getOverviewItem(product.name))
        .toBeVisible();

    await expect(checkoutStepTwoPage.getProductQuantity(product.name))
        .toHaveText('1');

    await expect(checkoutStepTwoPage.getProductPrice(product.name))
        .toHaveText(formatCurrency(product.price));

    await expect(checkoutStepTwoPage.itemTotal)
        .toHaveText(`Item total: ${formatCurrency(totals.itemTotal)}`);

    await expect(checkoutStepTwoPage.tax)
        .toHaveText(`Tax: ${formatCurrency(totals.tax)}`);

    await expect(checkoutStepTwoPage.total)
        .toHaveText(`Total: ${formatCurrency(totals.total)}`);

    await expect(checkoutStepTwoPage.finishButton).toBeEnabled();
    await expect(checkoutStepTwoPage.cancelButton).toBeEnabled();
});
