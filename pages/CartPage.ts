import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    readonly cartTitle: Locator;
    readonly cartItems: Locator;
    private readonly checkoutButton: Locator;
    private readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        super(page);

        this.cartTitle = this.page.getByText('Your Cart', { exact: true });
        this.cartItems = this.page.locator('[data-test="inventory-item"]');
        this.checkoutButton = this.page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = this.page.getByRole('button', { name: 'Continue Shopping' });
    }

    getCartItem(productName: string): Locator {
        return this.cartItems.filter({
            has: this.page.getByText(productName, { exact: true }),
        });
    }

    getProductPrice(productName: string): Locator {
        return this.getCartItem(productName)
            .locator('[data-test="inventory-item-price"]');
    }

    getProductQuantity(productName: string): Locator {
        return this.getCartItem(productName)
            .locator('[data-test="item-quantity"]');
    }

    async removeProduct(productName: string): Promise<void> {
        await this.getCartItem(productName)
            .getByRole('button', { name: 'Remove', exact: true })
            .click();
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }
}
