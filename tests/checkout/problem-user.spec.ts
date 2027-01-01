import { test, expect } from '../../fixtures';
import { validCheckoutInformation } from '../../data/checkoutData';
import { checkoutErrorMessages } from '../../data/errorMessages';

test('should reproduce incorrect name field behaviour for problem user', {
    tag: '@known-bug',
    annotation: {
        type: 'bug',
        description: 'Last name input modifies the first name and remains empty',
    },
}, async ({
    page,
    checkoutForUser,
}) => {
    const checkout = await checkoutForUser('PROBLEM_USER');
    const customer = validCheckoutInformation;
    const expectedFirstName = customer.lastName.slice(-1);

    await checkout.enterFirstName(customer.firstName);

    await expect(checkout.firstNameInput)
        .toHaveValue(customer.firstName);

    await checkout.lastNameInput.click();

    await expect(checkout.firstNameInput)
        .toHaveValue(customer.firstName);

    await checkout.lastNameInput.pressSequentially(customer.lastName);

    await expect(checkout.lastNameInput).toHaveValue('');

    await expect(checkout.firstNameInput)
        .toHaveValue(expectedFirstName);

    await checkout.enterPostalCode(customer.postalCode);

    await expect(checkout.postalCodeInput)
        .toHaveValue(customer.postalCode);

    await checkout.clickContinue();

    await expect(checkout.checkoutError).toBeVisible();

    await expect(checkout.checkoutError)
        .toHaveText(checkoutErrorMessages.lastNameRequired);

    await expect(page).toHaveURL('/checkout-step-one.html');
});
