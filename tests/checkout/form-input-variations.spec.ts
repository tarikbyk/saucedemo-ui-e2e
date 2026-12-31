import { test, expect } from '../../fixtures';
import {
    requiredFieldCases,
    knownBugInputCases,
} from '../../data/checkoutValidationCases';

for (const scenario of requiredFieldCases) {
    test(`should display an error message when ${scenario.name}`, async ({
        page,
        checkoutWithSingleProduct,
    }) => {
        const { customer, expectedError } = scenario;

        await checkoutWithSingleProduct.fillCheckoutInformation(customer);

        await checkoutWithSingleProduct.clickContinue();

        await expect(checkoutWithSingleProduct.checkoutError).toBeVisible();
        await expect(checkoutWithSingleProduct.checkoutError)
            .toHaveText(expectedError);

        await expect(page).toHaveURL('/checkout-step-one.html');

        await expect(checkoutWithSingleProduct.firstNameInput)
            .toHaveValue(customer.firstName);

        await expect(checkoutWithSingleProduct.lastNameInput)
            .toHaveValue(customer.lastName);

        await expect(checkoutWithSingleProduct.postalCodeInput)
            .toHaveValue(customer.postalCode);

        await expect(checkoutWithSingleProduct.cartBadge).toHaveText('1');
    });
}

for (const scenario of knownBugInputCases) {
    test(`should reproduce checkout acceptance of ${scenario.name}`, {
        tag: '@known-bug',
        annotation: {
            type: 'bug',
            description: 'QA-48: Checkout accepts unexpected customer input',
        },
    }, async ({
        page,
        checkoutWithSingleProduct,
        checkoutStepTwoPage,
    }) => {
        const { customer } = scenario;

        await checkoutWithSingleProduct.fillCheckoutInformation(customer);

        await expect(checkoutWithSingleProduct.firstNameInput)
            .toHaveValue(customer.firstName);

        await checkoutWithSingleProduct.clickContinue();

        await expect(page).toHaveURL('/checkout-step-two.html');
        await expect(checkoutStepTwoPage.overviewTitle).toBeVisible();

        await expect(checkoutStepTwoPage.overviewItems).toHaveCount(1);
        await expect(checkoutStepTwoPage.cartBadge).toHaveText('1');

        await expect(checkoutStepTwoPage.finishButton).toBeVisible();
        await expect(checkoutStepTwoPage.finishButton).toBeEnabled();
    });
}
