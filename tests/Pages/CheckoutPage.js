export class CheckoutPage {
    constructor (page) {
        this.page = page;
        this.botaoCheckout = page.getByTestId('checkout');
        this.inputFirstName = page.getByTestId('firstName');
        this.inputLastName = page.getByTestId('lastName');
        this.inputPostalCode = page.getByTestId('postalCode');
        this.botaoContinue = page.getByTestId('continue');
        this.botaoFinalizar = page.getByTestId('finish');
        this.mensagemFinalizacao = page.getByTestId('complete-header');
    }


async preencherFormulario (Nome, Sobrenome, Cep) {
    await this.inputFirstName.fill(Nome);
await this.inputLastName.fill(Sobrenome);
await this.inputPostalCode.fill(Cep);
await this.botaoContinue.click();
}
}