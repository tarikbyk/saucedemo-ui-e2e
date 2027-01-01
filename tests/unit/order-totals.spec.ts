import { test, expect } from '@playwright/test';
import { products } from '../../data/products';
import { calculateOrderTotals, formatCurrency } from '../../utils/orderTotals';

test.describe('Order total calculations', () => {

    test('should return zero totals for an empty cart', () => {
        const totals = calculateOrderTotals([]);

        expect(totals).toEqual({
            itemTotal: 0,
            tax: 0,
            total: 0,
        });
    });

    test('should calculate totals for a single product', () => {
        const totals = calculateOrderTotals([products.backpack]);

        expect(totals).toEqual({
            itemTotal: 29.99,
            tax: 2.40,
            total: 32.39,
        });
    });

    test('should calculate and round totals for multiple products', () => {
        const totals = calculateOrderTotals([
            products.backpack,
            products.bikeLight,
            products.boltTShirt,
        ]);

        expect(totals).toEqual({
            itemTotal: 55.97,
            tax: 4.48,
            total: 60.45,
        });
    });

    test('should round tax down to the nearest cent', () => {
        const totals = calculateOrderTotals([
            { name: 'Test Product', price: 10.05 },
        ]);

        expect(totals).toEqual({
            itemTotal: 10.05,
            tax: 0.80,
            total: 10.85,
        });
    });

});

test.describe('Currency formatting', () => {

    test('should format currency with two decimal places', () => {
        expect(formatCurrency(29.99)).toBe('$29.99');
        expect(formatCurrency(2.4)).toBe('$2.40');
        expect(formatCurrency(10)).toBe('$10.00');
        expect(formatCurrency(0)).toBe('$0.00');
    });

});
