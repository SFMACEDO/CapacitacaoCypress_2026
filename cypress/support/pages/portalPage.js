class PortalPage {
    elementos = {
        usuarioLogado: '[data-cy="current-user"]',
        botaoSair: '[data-cy="logout-button"]',
        btnCadastrarLivro: '[data-cy="nav-book-form"]'
    }
    clicarBotaoSair(){
        cy.get(this.elementos.botaoSair).click()
    }

    validarUsuarioLogado(usuario){
        cy.get(this.elementos.usuarioLogado).should('be.visible').should('have.text', usuario)
    }

    clicarBtnCadastrarLivro(){
        cy.get(this.elementos.btnCadastrarLivro).click()
    }


} export default PortalPage 

