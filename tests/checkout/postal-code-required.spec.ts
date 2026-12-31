import { test, expect } from '../../fixtures';
import { validCheckoutInformation } from '../../data/checkoutData';
import { checkoutErrorMessages } from '../../data/errorMessages';

test('should display an error message when postal code is empty', async ({
    page,
    checkoutWithSingleProduct,
}) => {
    const customer = validCheckoutInformation;

    await checkoutWithSingleProduct.enterFirstName(customer.firstName);
    await checkoutWithSingleProduct.enterLastName(customer.lastName);

    await expect(checkoutWithSingleProduct.postalCodeInput).toHaveValue('');

    await checkoutWithSingleProduct.clickContinue();

    await expect(checkoutWithSingleProduct.checkoutError).toBeVisible();
    await expect(checkoutWithSingleProduct.checkoutError)
        .toHaveText(checkoutErrorMessages.postalCodeRequired);

    await expect(page).toHaveURL('/checkout-step-one.html');

    await expect(checkoutWithSingleProduct.firstNameInput)
        .toHaveValue(customer.firstName);

    await expect(checkoutWithSingleProduct.lastNameInput)
        .toHaveValue(customer.lastName);

    await expect(checkoutWithSingleProduct.postalCodeInput).toHaveValue('');

    await expect(checkoutWithSingleProduct.cartBadge).toHaveText('1');
});
