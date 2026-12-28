export class LoginPage {
    constructor (page) {
        this.page = page;
        this.usernameInput = page.getByTestId('username');
        this.passwordInput = page.getByTestId('password');
        this.loginButton = page.getByTestId('login-button');
        this.erro = page.locator('[data-test="error"]');
    }
    async login (usuario, senha) {
        await this.usernameInput.fill(usuario);
        await this.passwordInput.fill(senha);
        await this.loginButton.click();
    }
}