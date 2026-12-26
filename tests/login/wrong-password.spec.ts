import { test, expect } from '@playwright/test';

test('should display an error message when logging in with a wrong password', async ({ page }) => {
    const username = process.env.STANDARD_USER;
    const wrongPassword = 'wrongpassword';
    const expectedErrorMessage = 'Epic sadface: Username and password do not match any user in this service';

    if (!username) {
        throw new Error('STANDARD_USER environment variable is missing or empty');
    }

    await page.goto('/');
    const usernameInput = page.getByRole('textbox', { name: 'Username' });
    await usernameInput.fill(username);
    await expect(usernameInput).toHaveValue(username);

    const passwordInput = page.getByLabel('Password');
    await passwordInput.fill(wrongPassword);
    await expect(passwordInput).toHaveValue(wrongPassword);

    const loginButton = page.getByRole('button', { name: 'Login' });
    await loginButton.click();
    await expect(page).toHaveURL('/');

    const loginError = page.getByRole('alert');
    await expect(loginError).toBeVisible();
    await expect(loginError).toHaveText(expectedErrorMessage);

});
