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

export const checkoutOverviewInformation = {
    paymentInformation: 'SauceCard #31337',
    shippingInformation: 'Free Pony Express Delivery!',
} as const;

export const checkoutCompleteInformation = {
    title: 'Checkout: Complete!',
    header: 'Thank you for your order!',
    message: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
} as const;
