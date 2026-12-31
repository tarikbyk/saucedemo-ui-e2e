export interface CheckoutInformation {
    firstName: string;
    lastName: string;
    postalCode: string;
}

export const validCheckoutInformation = {
    firstName: 'Tarik',
    lastName: 'Buyuk',
    postalCode: 'SW1A 1AA',
} as const satisfies CheckoutInformation;
