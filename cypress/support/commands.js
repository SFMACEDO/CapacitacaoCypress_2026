// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


 // Criando um comando customizado

 import LoginPage from "./pages/loginPage";
 import PortalPage from "./pages/portalPage";

  Cypress.Commands.add('login', () => {
    const loginPage = new LoginPage()
    const portalPage = new PortalPage()

    cy.fixture('usuarios').then((dadosUsuarios) => {
      const usuario = dadosUsuarios["Valido"];
        loginPage.preencherCampoEmail(usuario.email)
        loginPage.preencherCampoSenha(usuario.senha)
        loginPage.clicarBotaoEntrar()
      })
      portalPage.validarUsuarioLogado("QA Demonstração")
  });

    