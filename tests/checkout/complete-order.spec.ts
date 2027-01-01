import { test, expect } from '../../fixtures';
import { products } from '../../data/products';
import {
    validCheckoutInformation,
    checkoutCompleteInformation,
} from '../../data/checkoutData';

test('should complete an order successfully and clear the cart', async ({
    page,
    checkoutWithSingleProduct,
    checkoutStepTwoPage,
    checkoutCompletePage,
    inventoryPage,
    cartPage,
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

    await expect(checkoutCompletePage.completeTitle).toBeVisible();
    await expect(checkoutCompletePage.completeTitle)
        .toHaveText(checkoutCompleteInformation.title);

    await expect(checkoutCompletePage.confirmationHeader).toBeVisible();
    await expect(checkoutCompletePage.confirmationHeader)
        .toHaveText(checkoutCompleteInformation.header);

    await expect(checkoutCompletePage.confirmationMessage).toBeVisible();
    await expect(checkoutCompletePage.confirmationMessage)
        .toHaveText(checkoutCompleteInformation.message);

    await expect(checkoutCompletePage.confirmationImage).toBeVisible();

    await expect.poll(async () => {
        return checkoutCompletePage.confirmationImage.evaluate(
            (image: HTMLImageElement) =>
                image.complete && image.naturalWidth > 0,
        );
    }).toBe(true);

    await expect(checkoutCompletePage.cartBadge).toHaveCount(0);
    await expect(checkoutCompletePage.backHomeButton).toBeVisible();
    await expect(checkoutCompletePage.backHomeButton).toBeEnabled();

    await checkoutCompletePage.clickBackHome();

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.productsTitle).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    await expect(inventoryPage.getAddToCartButton(product.name))
        .toBeVisible();

    await inventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
});
