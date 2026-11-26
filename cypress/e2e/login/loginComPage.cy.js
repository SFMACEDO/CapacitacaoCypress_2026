
import LoginPage from "../../support/pages/loginPage";
import PortalPage from "../../support/pages/portalPage";

describe('Validação do login com Page Object', () =>{
    const loginPage = new LoginPage()
    const portalPage = new PortalPage()

    beforeEach(() => {
       cy.visit('/')
    });

    it('Realizar logout', () => {
        cy.fixture('usuarios').then((dadosUsuarios) => {
            const usuario = dadosUsuarios["Valido"];
            loginPage.preencherCampoEmail(usuario.email)
            loginPage.preencherCampoSenha(usuario.senha)
            loginPage.clicarBotaoEntrar()
        })
        portalPage.validarUsuarioLogado("QA Demonstração")
        portalPage.clicarBotaoSair()
        loginPage.validarLoginPage()
    });

    it('Realizar login sucesso', () => {
        cy.fixture('usuarios').then((dadosUsuarios) => {
            const usuario = dadosUsuarios["Valido"];
            loginPage.preencherCampoEmail(usuario.email)
            loginPage.preencherCampoSenha(usuario.senha)
            loginPage.clicarBotaoEntrar()
        })
        portalPage.validarUsuarioLogado("QA Demonstração")
    });
});