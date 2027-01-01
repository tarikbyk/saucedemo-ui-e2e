import type { Product } from '../data/products';

export interface OrderTotals {
    itemTotal: number;
    tax: number;
    total: number;
}

const TAX_RATE = 0.08;

export function calculateOrderTotals(
    products: readonly Product[],
): OrderTotals {
    const itemTotalInCents = products.reduce((sum, product) => {
        return sum + Math.round(product.price * 100);
    }, 0);

    const taxInCents = Math.round(itemTotalInCents * TAX_RATE);
    const totalInCents = itemTotalInCents + taxInCents;

    return {
        itemTotal: itemTotalInCents / 100,
        tax: taxInCents / 100,
        total: totalInCents / 100,
    };
}

export function formatCurrency(amount: number): string {
    return `$${amount.toFixed(2)}`;
}
