import type { Page, Locator } from '@playwright/test';

export abstract class BasePage {
    protected readonly page: Page;
    readonly cartBadge: Locator;
    private readonly cartLink: Locator;
    private readonly menuButton: Locator;
    private readonly closedMenu: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = this.page.locator('[data-test="shopping-cart-link"]');
        this.menuButton = this.page.locator('#react-burger-menu-btn');
        this.closedMenu = this.page.locator('.bm-menu-wrap[aria-hidden="true"][hidden]');
        this.logoutLink = this.page.locator('[data-test="logout-sidebar-link"]');
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
    }

    async openMenu(): Promise<void> {
        await this.closedMenu.waitFor({ state: 'attached' });
        await this.menuButton.click();
        await this.logoutLink.waitFor({ state: 'visible' });
    }

    private async clickLogout(): Promise<void> {
        await this.logoutLink.click();
    }

    async logout(): Promise<void> {
        await this.openMenu();
        await this.clickLogout();
    }
}
