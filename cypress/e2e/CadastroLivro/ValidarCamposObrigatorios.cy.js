/// <reference types-"Cypress" />


import LoginPage from "../../support/loginPage";


describe('Campos obrigatorios', () => {

    //Instancia do objeto loginPage
    const loginPage = new LoginPage()

    beforeEach(() => {
       cy.visit('/')
    });

    it('Validar campo email obrigatorios', () => {
      //  loginPage.preencherCampoEmail("qa@biblioteca.com")
        loginPage.preencherCampoSenha("Cypress123!")
        loginPage.clicarBotaoEntrar()
        loginPage.validarEmailObrigatorio()   
        loginPage.validarMensagemCampoObrigatorio('Informe o e-mail.') 
    });

        it('Validar campo senha obrigatoria', () => {
        loginPage.preencherCampoEmail("qa@biblioteca.com")
      //  loginPage.preencherCampoSenha("Cypress123!")
        loginPage.clicarBotaoEntrar()
        loginPage.validarSenhaObrigatoria()    
        loginPage.validarMensagemCampoObrigatorio('Informe a senha.')
    });

});