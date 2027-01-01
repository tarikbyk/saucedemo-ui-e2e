import { test, expect } from '../../fixtures';
import { LoginPage } from '../../pages/LoginPage';
import { loginErrorMessages } from '../../data/errorMessages';

test('should redirect unauthenticated users to login when accessing checkout', async ({
    page,
    checkoutStepOnePage,
}) => {
    const loginPage = new LoginPage(page);

    await page.goto('/checkout-step-one.html');

    await expect(page).toHaveURL('/');

    await expect(loginPage.loginError).toBeVisible();

    await expect(loginPage.loginError)
        .toHaveText(loginErrorMessages.checkoutAccessDenied);

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();

    await expect(checkoutStepOnePage.checkoutTitle).toHaveCount(0);
    await expect(checkoutStepOnePage.firstNameInput).toHaveCount(0);
    await expect(checkoutStepOnePage.lastNameInput).toHaveCount(0);
    await expect(checkoutStepOnePage.postalCodeInput).toHaveCount(0);
});
