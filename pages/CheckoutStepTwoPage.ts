import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutStepTwoPage extends BasePage {
    readonly overviewTitle: Locator;
    readonly overviewItems: Locator;
    readonly paymentInformation: Locator;
    readonly shippingInformation: Locator;
    readonly itemTotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;

    constructor(page: Page) {
        super(page);

        this.overviewTitle = this.page.getByText('Checkout: Overview', { exact: true });
        this.overviewItems = this.page.locator('[data-test="inventory-item"]');
        this.paymentInformation = this.page.locator('[data-test="payment-info-value"]');
        this.shippingInformation = this.page.locator('[data-test="shipping-info-value"]');
        this.itemTotal = this.page.locator('[data-test="subtotal-label"]');
        this.tax = this.page.locator('[data-test="tax-label"]');
        this.total = this.page.locator('[data-test="total-label"]');
        this.finishButton = this.page.getByRole('button', { name: 'Finish', exact: true });
        this.cancelButton = this.page.getByRole('button', { name: 'Cancel', exact: true });
    }

    getOverviewItem(productName: string): Locator {
        return this.overviewItems.filter({
            has: this.page.getByText(productName, { exact: true }),
        });
    }

    getProductPrice(productName: string): Locator {
        return this.getOverviewItem(productName)
            .locator('[data-test="inventory-item-price"]');
    }

    getProductQuantity(productName: string): Locator {
        return this.getOverviewItem(productName)
            .locator('[data-test="item-quantity"]');
    }

    getProductDescription(productName: string): Locator {
        return this.getOverviewItem(productName)
            .locator('[data-test="inventory-item-desc"]');
    }

    async clickFinish(): Promise<void> {
        await this.finishButton.click();
    }

    async clickCancel(): Promise<void> {
        await this.cancelButton.click();
    }
}
