import { test, expect } from '../../fixtures';
import {
    validCheckoutInformation,
    checkoutCompleteInformation,
} from '../../data/checkoutData';
import { products } from '../../data/products';

test('should reproduce checkout confirmation with an empty cart after browser back navigation', {
    tag: '@known-bug',
    annotation: {
        type: 'bug',
        description: 'Checkout confirmation can be displayed again with an empty cart after browser back navigation',
    },
}, async ({
    page,
    checkoutWithSingleProduct,
    checkoutStepTwoPage,
    checkoutCompletePage,
}) => {
    const product = products.backpack;

    await checkoutWithSingleProduct.fillCheckoutInformation(
        validCheckoutInformation,
    );

    await checkoutWithSingleProduct.clickContinue();

    await expect(page).toHaveURL('/checkout-step-two.html');
    await expect(checkoutStepTwoPage.overviewTitle).toBeVisible();
    await expect(checkoutStepTwoPage.overviewItems).toHaveCount(1);

    await expect(checkoutStepTwoPage.getOverviewItem(product.name))
        .toBeVisible();

    await checkoutStepTwoPage.clickFinish();

    await expect(page).toHaveURL('/checkout-complete.html');

    await expect(checkoutCompletePage.confirmationHeader)
        .toHaveText(checkoutCompleteInformation.header);

    await expect(checkoutCompletePage.cartBadge).toHaveCount(0);

    await page.goBack();

    await expect(page).toHaveURL('/checkout-step-two.html');
    await expect(checkoutStepTwoPage.overviewTitle).toBeVisible();

    await expect(checkoutStepTwoPage.overviewItems).toHaveCount(0);
    await expect(checkoutStepTwoPage.cartBadge).toHaveCount(0);

    await expect(checkoutStepTwoPage.itemTotal)
        .toHaveText('Item total: $0');

    await expect(checkoutStepTwoPage.tax)
        .toHaveText('Tax: $0.00');

    await expect(checkoutStepTwoPage.total)
        .toHaveText('Total: $0.00');

    await expect(checkoutStepTwoPage.finishButton).toBeVisible();
    await expect(checkoutStepTwoPage.finishButton).toBeEnabled();

    await checkoutStepTwoPage.clickFinish();

    await expect(page).toHaveURL('/checkout-complete.html');
    await expect(checkoutCompletePage.completeTitle).toBeVisible();

    await expect(checkoutCompletePage.confirmationHeader)
        .toBeVisible();

    await expect(checkoutCompletePage.confirmationHeader)
        .toHaveText(checkoutCompleteInformation.header);

    await expect(checkoutCompletePage.confirmationMessage)
        .toBeVisible();

    await expect(checkoutCompletePage.confirmationMessage)
        .toHaveText(checkoutCompleteInformation.message);

    await expect(checkoutCompletePage.backHomeButton).toBeVisible();
    await expect(checkoutCompletePage.cartBadge).toHaveCount(0);
});
