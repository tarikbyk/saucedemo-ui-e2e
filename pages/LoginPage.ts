import type { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    readonly loginError: Locator;
    private readonly dismissErrorButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = this.page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = this.page.getByLabel('Password');
        this.loginButton = this.page.getByRole('button', { name: 'Login' });
        this.loginError = this.page.getByRole('alert');
        this.dismissErrorButton = this.page.locator('[data-test="error-button"]');
    }

    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async clickLogin(): Promise<void> {
        await this.loginButton.click();
    }

    async login(username: string, password: string): Promise<void> {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async dismissError(): Promise<void> {
        await this.dismissErrorButton.click();
    }
}
