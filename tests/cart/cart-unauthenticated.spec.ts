import { test, expect } from '../../fixtures';
import { LoginPage } from '../../pages/LoginPage';
import { loginErrorMessages } from '../../data/errorMessages';

test('should redirect unauthenticated users to the login page when accessing the cart directly', async ({
    page,
    cartPage,
}) => {
    const loginPage = new LoginPage(page);

    await page.goto('/cart.html');

    await expect(page).toHaveURL('/');

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.cartAccessDenied);

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();

    await expect(cartPage.cartTitle).toBeHidden();
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.checkoutButton).toBeHidden();
});
