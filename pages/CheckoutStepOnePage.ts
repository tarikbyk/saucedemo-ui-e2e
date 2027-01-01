import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import type { CheckoutInformation } from '../data/checkoutData';

export class CheckoutStepOnePage extends BasePage {
    readonly checkoutTitle: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly checkoutError: Locator;

    constructor(page: Page) {
        super(page);

        this.checkoutTitle = this.page.getByText('Checkout: Your Information', { exact: true });
        this.firstNameInput = this.page.getByPlaceholder('First Name', { exact: true });
        this.lastNameInput = this.page.getByPlaceholder('Last Name', { exact: true });
        this.postalCodeInput = this.page.getByPlaceholder('Zip/Postal Code', { exact: true });
        this.continueButton = this.page.getByRole('button', { name: 'Continue', exact: true });
        this.cancelButton = this.page.getByRole('button', { name: 'Cancel', exact: true });
        this.checkoutError = this.page.locator('[data-test="error"]');
    }

    async enterFirstName(firstName: string): Promise<void> {
        await this.firstNameInput.fill('');

        if (firstName) {
            await this.firstNameInput.pressSequentially(firstName);
        }
    }

    async enterLastName(lastName: string): Promise<void> {
        await this.lastNameInput.fill(lastName);
    }

    async enterPostalCode(postalCode: string): Promise<void> {
        await this.postalCodeInput.fill(postalCode);
    }

    async clickContinue(): Promise<void> {
        await this.continueButton.click();
    }

    async clickCancel(): Promise<void> {
        await this.cancelButton.click();
    }

    async fillCheckoutInformation(customer: CheckoutInformation): Promise<void> {
        const { firstName, lastName, postalCode } = customer;

        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterPostalCode(postalCode);
    }
}
