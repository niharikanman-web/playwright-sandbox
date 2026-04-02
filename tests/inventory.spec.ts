import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { USERS } from '../fixtures/test-data';

test.describe('Inventory', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    inventoryPage = new InventoryPage(page);
  });

  test('should display 6 products', async () => {
    const count = await inventoryPage.inventoryItems.count();
    expect(count).toBe(6);
  });

  test('should add item to cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    const count = await inventoryPage.getCartCount();
    expect(count).toBe(1);
  });

  test('should add multiple items to cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.addItemToCart('Sauce Labs Bike Light');
    const count = await inventoryPage.getCartCount();
    expect(count).toBe(2);
  });

  test('should remove item from cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.removeItemFromCart('Sauce Labs Backpack');
    const count = await inventoryPage.getCartCount();
    expect(count).toBe(0);
  });

  test('should sort products A to Z', async ({ page }) => {
    await inventoryPage.sortBy('az');
    const firstItem = page.locator('.inventory_item_name').first();
    await expect(firstItem).toHaveText('Sauce Labs Backpack');
  });

  test('should sort products Z to A', async ({ page }) => {
    await inventoryPage.sortBy('za');
    const firstItem = page.locator('.inventory_item_name').first();
    await expect(firstItem).toHaveText('Test.allTheThings() T-Shirt (Red)');
  });

  test('should sort products by price low to high', async ({ page }) => {
    await inventoryPage.sortBy('lohi');
    const firstPrice = page.locator('.inventory_item_price').first();
    await expect(firstPrice).toHaveText('$7.99');
  });

  test('should sort products by price high to low', async ({ page }) => {
    await inventoryPage.sortBy('hilo');
    const firstPrice = page.locator('.inventory_item_price').first();
    await expect(firstPrice).toHaveText('$49.99');
  });

  test('should navigate to product detail page', async ({ page }) => {
    await page.locator('.inventory_item_name').first().click();
    await expect(page).toHaveURL(/inventory-item/);
  });

  test('should logout successfully', async ({ page }) => {
    await inventoryPage.logout();
    await expect(page).toHaveURL('/');
  });
});