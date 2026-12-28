import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginErrorMessages } from '../../data/errorMessages';

test('should dismiss the login error message when the close button is clicked', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.clickLogin();

    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toHaveText(loginErrorMessages.usernameRequired);

    await loginPage.dismissError();

    await expect(loginPage.loginError).toBeHidden();
    await expect(page).toHaveURL('/');
});
