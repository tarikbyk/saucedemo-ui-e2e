import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    readonly cartTitle: Locator;
    readonly cartItems: Locator;
    readonly quantityLabel: Locator;
    readonly descriptionLabel: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        super(page);

        this.cartTitle = this.page.getByText('Your Cart', { exact: true });
        this.cartItems = this.page.locator('[data-test="inventory-item"]');
        this.quantityLabel = this.page.getByText('QTY', { exact: true });
        this.descriptionLabel = this.page.getByText('Description', { exact: true });
        this.checkoutButton = this.page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = this.page.getByRole('button', { name: 'Continue Shopping' });
    }

    getCartItem(productName: string): Locator {
        return this.cartItems.filter({
            has: this.page.getByText(productName, { exact: true }),
        });
    }

    getProductName(productName: string): Locator {
        return this.getCartItem(productName)
            .locator('[data-test="inventory-item-name"]');
    }

    getProductDescription(productName: string): Locator {
        return this.getCartItem(productName)
            .locator('[data-test="inventory-item-desc"]');
    }

    getProductPrice(productName: string): Locator {
        return this.getCartItem(productName)
            .locator('[data-test="inventory-item-price"]');
    }

    getProductQuantity(productName: string): Locator {
        return this.getCartItem(productName)
            .locator('[data-test="item-quantity"]');
    }

    getRemoveButton(productName: string): Locator {
        return this.getCartItem(productName)
            .getByRole('button', { name: 'Remove', exact: true });
    }

    async removeProduct(productName: string): Promise<void> {
        await this.getRemoveButton(productName).click();
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }
}
