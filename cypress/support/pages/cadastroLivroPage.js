class CadastroLivroPage {
    elementos = {
        titulo: '#title',
        autor: '#author',
        isbn: '#isbn',
        categoria: '#category',
        ano: '#year',
        quantidade: '#quantity',
        novo:'[data-cy="condition-new"]',
        bom: '[data-cy="condition-good"]',
        usado: '[data-cy="condition-used"]',
        salvar:'[data-cy="book-save"]',
        msgSucesso:'[data-cy="book-message"]'
    }


    preencherCampoTitulo(titulo){
        cy.get(this.elementos.titulo).type(titulo)
    }

    preencherCampoAutor(autor){
    cy.get(this.elementos.autor).type(autor)
    }

    preencherCampoIsbn(isbn){
        cy.get(this.elementos.isbn).type(isbn)
    }

    preencherCampoCategoria(categoria){
        cy.get(this.elementos.categoria).select(categoria)
    }

    preencherCampoAno(ano){
        cy.get(this.elementos.ano).type(ano)
    }

    preencherCampoQuantidade(quantidade){
        cy.get(this.elementos.quantidade).clear().type(quantidade)
        cy.get(this.elementos.quantidade).should('have.value', quantidade)
    }

    selecionarCondicaoUsado(){
        cy.get(this.elementos.usado).check()
        cy.get(this.elementos.usado).should('be.checked')
    }

    selecionarCondicaoBom(){
        cy.get(this.elementos.bom).check()
        cy.get(this.elementos.bom).should('be.checked')
    }

    selecionarCondicaoNovo(){
        cy.get(this.elementos.novo).check()
        cy.get(this.elementos.novo).should('be.checked')
    }
    salvarLivro(){
        cy.get(this.elementos.salvar).click()
    }

    validarCadastroSucesso(msgCad){
        cy.get(this.elementos.msgSucesso).should('have.text', msgCad)
    }

} export default CadastroLivroPage

