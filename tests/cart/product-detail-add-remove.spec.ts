import { test, expect } from '../../fixtures';
import { products } from '../../data/products';

test('should add and remove a product from the product details page', async ({
    page,
    authenticatedInventoryPage,
    productDetailsPage,
    cartPage,
}) => {
    const product = products.backpack;

    await expect(authenticatedInventoryPage.cartBadge).toHaveCount(0);

    await authenticatedInventoryPage.openProductDetails(product.name);

    await expect(page).toHaveURL(`/inventory-item.html?id=${product.id}`);
    await expect(productDetailsPage.backToProductsButton).toBeVisible();

    await expect(productDetailsPage.productName).toHaveCount(1);
    await expect(productDetailsPage.productName).toBeVisible();
    await expect(productDetailsPage.productName).toHaveText(product.name);

    await expect(productDetailsPage.productDescription)
        .toHaveText(product.description);

    await expect(productDetailsPage.productPrice)
        .toHaveText(`$${product.price.toFixed(2)}`);

    const productImage = productDetailsPage.getProductImage(product.name);

    await expect(productImage).toBeVisible();
    await expect(productImage).toHaveJSProperty('complete', true);

    await expect.poll(async () => {
        return productImage.evaluate((image: HTMLImageElement) => image.naturalWidth);
    }).toBeGreaterThan(0);

    await expect(productDetailsPage.addToCartButton).toBeVisible();
    await expect(productDetailsPage.removeButton).toBeHidden();

    await productDetailsPage.addToCart();

    await expect(productDetailsPage.cartBadge).toHaveText('1');
    await expect(productDetailsPage.removeButton).toBeVisible();
    await expect(productDetailsPage.addToCartButton).toBeHidden();

    await productDetailsPage.removeFromCart();

    await expect(productDetailsPage.cartBadge).toHaveCount(0);
    await expect(productDetailsPage.addToCartButton).toBeVisible();
    await expect(productDetailsPage.removeButton).toBeHidden();

    await productDetailsPage.backToProducts();

    await expect(page).toHaveURL('/inventory.html');
    await expect(authenticatedInventoryPage.productsTitle).toBeVisible();

    await expect(authenticatedInventoryPage.cartBadge).toHaveCount(0);

    await expect(authenticatedInventoryPage.getAddToCartButton(product.name))
        .toBeVisible();

    await authenticatedInventoryPage.openCart();

    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.cartTitle).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(0);
});
