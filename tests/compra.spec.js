import {test, expect} from '@playwright/test';
import { ProdutosPage } from './Pages/ProdutosPage.js';
import { CheckoutPage } from './Pages/CheckoutPage.js';

test.use({storageState: 'playwright/.auth/usuario.json'});

test ('Compra uma mochila do começo ao fim', async ({ page }) => {

    const produtos = new ProdutosPage(page);
    const checkout = new CheckoutPage(page);

    await test.step('Adiciona mochila ao carrinho', async () => {
        await page.goto('/inventory.html');
        await produtos.adicionar('sauce-labs-backpack');
        await expect(produtos.ContadorCarrinho).toHaveText('1');
    });

    await test.step('Abre o carinho', async () => {
        await produtos.irParaCarrinho();
        await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    }); 

    await test.step('preenche os dados da entrega', async () => {
        await checkout.botaoCheckout.click();
        await checkout.preencherFormulario('Maria', 'Silva', '88000-000');
        
    });

    await test.step('Finaliza a compra', async () => {
        await checkout.botaoFinalizar.click();
        await expect(checkout.mensagemFinalizacao).toHaveText("Thank you for your order!");
    });
});
