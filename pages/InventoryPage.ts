import type { Page, Locator } from '@playwright/test';

export class InventoryPage {
    private readonly page: Page;
    readonly productsTitle: Locator;
    readonly inventoryItems: Locator;
    readonly cartBadge: Locator;
    private readonly menuButton: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productsTitle = this.page.getByText('Products', { exact: true });
        this.inventoryItems = this.page.locator('[data-test="inventory-item"]');
        this.cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
        this.menuButton = this.page.locator('#react-burger-menu-btn');
        this.logoutLink = this.page.locator('[data-test="logout-sidebar-link"]');
    }

    async openMenu(): Promise<void> {
        await this.menuButton.click();
    }

    async clickLogout(): Promise<void> {
        await this.logoutLink.click();
    }

    async logout(): Promise<void> {
        await this.openMenu();
        await this.clickLogout();
    }
}
