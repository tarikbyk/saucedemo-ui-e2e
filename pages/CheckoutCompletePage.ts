import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
    readonly completeTitle: Locator;
    readonly confirmationHeader: Locator;
    readonly confirmationMessage: Locator;
    readonly confirmationImage: Locator;
    readonly backHomeButton: Locator;
    readonly generatePdfButton: Locator;

    constructor(page: Page) {
        super(page);

        this.completeTitle = this.page.locator('[data-test="title"]');
        this.confirmationHeader = this.page.locator('[data-test="complete-header"]');
        this.confirmationMessage = this.page.locator('[data-test="complete-text"]');
        this.confirmationImage = this.page.locator('[data-test="pony-express"]');
        this.backHomeButton = this.page.getByRole('button', {
            name: 'Back Home',
            exact: true,
        });
        this.generatePdfButton = this.page.getByRole('button', {
            name: 'Generate PDF order',
            exact: true,
        });
    }

    async clickBackHome(): Promise<void> {
        await this.backHomeButton.click();
    }
}
