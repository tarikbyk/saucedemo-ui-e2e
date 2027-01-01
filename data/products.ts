export interface Product {
    id?: number;
    name: string;
    price: number;
    description?: string;
}

export const products = {
    backpack: {
        id: 4,
        name: 'Sauce Labs Backpack',
        price: 29.99,
        description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    },
    bikeLight: {
        name: 'Sauce Labs Bike Light',
        price: 9.99,
    },
    boltTShirt: {
        name: 'Sauce Labs Bolt T-Shirt',
        price: 15.99,
    },
    fleeceJacket: {
        name: 'Sauce Labs Fleece Jacket',
        price: 49.99,
    },
    onesie: {
        name: 'Sauce Labs Onesie',
        price: 7.99,
    },
    redTShirt: {
        name: 'Test.allTheThings() T-Shirt (Red)',
        price: 15.99,
    },
} as const satisfies Record<string, Product>;

export const checkoutProducts = [
    products.backpack,
    products.bikeLight,
    products.boltTShirt,
] as const satisfies readonly Product[];
