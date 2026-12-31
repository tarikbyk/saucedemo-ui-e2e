import type { CheckoutInformation } from './checkoutData';
import { validCheckoutInformation } from './checkoutData';
import { checkoutErrorMessages } from './errorMessages';

interface CheckoutValidationCase {
    name: string;
    customer: CheckoutInformation;
    expectedError: string;
}

export const requiredFieldCases = [
    {
        name: 'first name is empty',
        customer: {
            ...validCheckoutInformation,
            firstName: '',
        },
        expectedError: checkoutErrorMessages.firstNameRequired,
    },
    {
        name: 'last name is empty',
        customer: {
            ...validCheckoutInformation,
            lastName: '',
        },
        expectedError: checkoutErrorMessages.lastNameRequired,
    },
    {
        name: 'all required fields are empty',
        customer: {
            firstName: '',
            lastName: '',
            postalCode: '',
        },
        expectedError: checkoutErrorMessages.firstNameRequired,
    },
] as const satisfies readonly CheckoutValidationCase[];

interface CheckoutInputVariation {
    name: string;
    customer: CheckoutInformation;
}

export const knownBugInputCases = [
    {
        name: 'a whitespace-only first name',
        customer: {
            ...validCheckoutInformation,
            firstName: ' ',
        },
    },
    {
        name: 'HTML-formatted text in the first name',
        customer: {
            ...validCheckoutInformation,
            firstName: '<b>Test</b>',
        },
    },
    {
        name: 'a 256-character first name',
        customer: {
            ...validCheckoutInformation,
            firstName: 'A'.repeat(256),
        },
    },
] as const satisfies readonly CheckoutInputVariation[];
