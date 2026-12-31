import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
    readonly productName: Locator;
    readonly productDescription: Locator;
    readonly productPrice: Locator;
    readonly addToCartButton: Locator;
    readonly removeButton: Locator;
    readonly backToProductsButton: Locator;

    constructor(page: Page) {
        super(page);

        this.productName = this.page.locator('[data-test="inventory-item-name"]');
        this.productDescription = this.page.locator('[data-test="inventory-item-desc"]');
        this.productPrice = this.page.locator('[data-test="inventory-item-price"]');
        this.addToCartButton = this.page.getByRole('button', { name: 'Add to cart', exact: true });
        this.removeButton = this.page.getByRole('button', { name: 'Remove', exact: true });
        this.backToProductsButton = this.page.getByRole('button', { name: 'Back to products', exact: true });
    }

    getProductImage(productName: string): Locator {
        return this.page.getByRole('img', { name: productName, exact: true });
    }

    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    async removeFromCart(): Promise<void> {
        await this.removeButton.click();
    }

    async backToProducts(): Promise<void> {
        await this.backToProductsButton.click();
    }
}
