

class LoginPage {
    //Página com elementos e ações da tela de login 

    elementos = {
        campoEmail:'#login-email',
        campoSenha: '#login-password',
        botaoEntrar: 'button[data-cy="login-submit"]',
        acessarConta: '#login-panel > h2',
        cadastarUsuario:'[data-cy="tab-register"]'
    }

    preencherCampoEmail(email){
        cy.get(this.elementos.campoEmail).type(email)
    }
    preencherCampoSenha(senha){
        cy.get(this.elementos.campoSenha).type(senha)
    }

    clicarBotaoEntrar(){
        cy.get(this.elementos.botaoEntrar).click()
    }

    validarEmailObrigatorio(){
        cy.get('#login-email-err').should('have.text', 'Informe o e-mail.')
    }

    validarSenhaObrigatoria(){
        cy.get('#login-password-err').should('have.text', 'Informe a senha.')
    }

    validarMensagemCampoObrigatorio(msg){
        cy.get('span[class="err"]').should('have.text', msg)
    }

    validarLoginPage(){
        cy.get(this.elementos.acessarConta).should('have.text', 'Acesse sua conta')
    }

    btnCadastrarUsuario(){
        cy.get(this.elementos.cadastarUsuario).click()
    }

} export default LoginPage
