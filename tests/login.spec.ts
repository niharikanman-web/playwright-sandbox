import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { USERS } from '../fixtures/test-data';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should login successfully with standard user', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectToBeOnInventoryPage();
  });

  test('should show error for locked out user', async () => {
    await loginPage.login(USERS.locked.username, USERS.locked.password);
    await loginPage.expectLoginError('Sorry, this user has been locked out');
  });

  test('should show error for invalid credentials', async () => {
    await loginPage.login('invalid_user', 'wrong_password');
    await loginPage.expectLoginError('Username and password do not match');
  });

  test('should show error when username is empty', async () => {
    await loginPage.login('', USERS.standard.password);
    await loginPage.expectLoginError('Username is required');
  });

  test('should show error when password is empty', async () => {
    await loginPage.login(USERS.standard.username, '');
    await loginPage.expectLoginError('Password is required');
  });

  test('should login with problem user', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await loginPage.login(USERS.problem.username, USERS.problem.password);
    await inventoryPage.expectToBeOnInventoryPage();
  });

  test('should redirect to login when accessing inventory directly', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL('/');
  });
});