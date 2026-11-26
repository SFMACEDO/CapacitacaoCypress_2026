
import PortalPage from "../../support/pages/portalPage";
import CadastroLivroPage from "../../support/pages/cadastroLivroPage";

describe('Cadstro de livros', () => {
    
    const portalPage = new PortalPage()
    const cadastroLivroPage = new CadastroLivroPage()

    beforeEach(() => {
       cy.visit('/')
       cy.login()
    });

    it('Realizar cadastro de livro', () => {
        portalPage.clicarBtnCadastrarLivro()
        cy.fixture('livros').then((dadosLivros) => {
            const livroUm = dadosLivros ["Livro_3"];
            cadastroLivroPage.preencherCampoTitulo(livroUm.titulo)
            cadastroLivroPage.preencherCampoAutor(livroUm.autor)
            cadastroLivroPage.preencherCampoIsbn(livroUm.isbn)
            cadastroLivroPage.preencherCampoCategoria(livroUm.categoria)
            cadastroLivroPage.preencherCampoAno(livroUm.ano)
            cadastroLivroPage.preencherCampoQuantidade(livroUm.quantidade)
        })
        cadastroLivroPage.selecionarCondicaoUsado()
        cadastroLivroPage.salvarLivro()
        cadastroLivroPage.validarCadastroSucesso("Livro cadastrado com sucesso!")
    });
});