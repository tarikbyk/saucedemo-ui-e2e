import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
    readonly productsTitle: Locator;
    readonly inventoryItems: Locator;

    constructor(page: Page) {
        super(page);

        this.productsTitle = this.page.getByText('Products', { exact: true });
        this.inventoryItems = this.page.locator('[data-test="inventory-item"]');
    }

    private getProductCard(productName: string): Locator {
        return this.inventoryItems.filter({
            has: this.page.getByText(productName, { exact: true }),
        });
    }

    async openProductDetails(productName: string): Promise<void> {
        await this.getProductCard(productName)
            .getByText(productName, { exact: true })
            .click();
    }

    getAddToCartButton(productName: string): Locator {
        return this.getProductCard(productName)
            .getByRole('button', { name: 'Add to cart', exact: true });
    }

    getRemoveButton(productName: string): Locator {
        return this.getProductCard(productName)
            .getByRole('button', { name: 'Remove', exact: true });
    }

    async addProductToCart(productName: string): Promise<void> {
        await this.getAddToCartButton(productName).click();
    }

    async removeProductFromCart(productName: string): Promise<void> {
        await this.getRemoveButton(productName).click();
    }
}
