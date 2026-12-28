import {test, expect} from '@playwright/test';

const ListadeUsuarios = [
    'standard_user',
    'problem_user',
    'performance_glitch_user',
    'visual_user',
    
];
for (const usuario of ListadeUsuarios) {
    test (`login funciona para ${usuario}`, async ({ page }) => {
    await page.goto('/'); // abre a página inicial
    await page.getByTestId('username').fill(usuario);
    await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD);
    await page.getByTestId('login-button').click();
    // o performance_glitch_user é um usuario que carrega de  10 para 5 segs

    await expect(page.getByTestId('title')).toHaveText('Products', {timeout: 10000}); // espera até 10 segs para carregar a página


});
}