import { test, expect } from '../../fixtures';
import { validCheckoutInformation } from '../../data/checkoutData';
import { products } from '../../data/products';

test('should reproduce checkout continuing with an empty last name for error user', {
    tag: '@known-bug',
    annotation: {
        type: 'bug',
        description: 'Checkout continues despite the last name remaining empty',
    },
}, async ({
    page,
    checkoutForUser,
    checkoutStepTwoPage,
}) => {
    const checkout = await checkoutForUser('ERROR_USER');
    const customer = validCheckoutInformation;

    await checkout.enterFirstName(customer.firstName);

    await expect(checkout.firstNameInput)
        .toHaveValue(customer.firstName);

    await checkout.lastNameInput.click();
    await checkout.lastNameInput.pressSequentially(customer.lastName);

    await checkout.enterPostalCode(customer.postalCode);

    await expect(checkout.firstNameInput)
        .toHaveValue(customer.firstName);

    await expect(checkout.lastNameInput).toHaveValue('');

    await expect(checkout.postalCodeInput)
        .toHaveValue(customer.postalCode);

    await checkout.clickContinue();

    await expect(page).toHaveURL('/checkout-step-two.html');
    await expect(checkoutStepTwoPage.overviewTitle).toBeVisible();

    await expect(checkoutStepTwoPage.getOverviewItem(products.backpack.name))
        .toBeVisible();
});
