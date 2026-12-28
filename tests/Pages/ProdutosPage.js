export class ProdutosPage {
    constructor (page) {
        this.page = page;
        this.titulo = page.getByTestId('title');
        this.IconeCarrinho = page.getByTestId('shopping-cart-link');
        this.ContadorCarrinho = page.getByTestId('shopping-cart-badge');
    }


async adicionar (Produto)   {
    await this.page.getByTestId(`add-to-cart-${Produto}`).click();
}

async irParaCarrinho () {
    await this.IconeCarrinho.click();
 }
}