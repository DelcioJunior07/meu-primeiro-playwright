import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { ProdutosPage } from './pages/ProdutosPage.js';
import { CheckoutPage } from './pages/CheckoutPage.js';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
   // await page.pause(); // começa o teste pausado para inspecionar elementos

  });

  test('entra com usuário e senha', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test('mostra erro para usuário bloqueado', async ({ page }) => {
    const Login = new LoginPage(page);
    await Login.login('locked_out_user', process.env.SAUCE_PASSWORD);
    await expect(Login.erro).toContainText('locked out.');


  });
});
