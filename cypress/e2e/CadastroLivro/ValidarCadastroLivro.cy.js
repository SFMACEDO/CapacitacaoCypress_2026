
describe('Cadastro de livros', () => {
//Realziar login
    beforeEach(() => {
       cy.visit('/')
       cy.login();
    })

 
    it('Realizar cadastro de livro com variavel', () => {
       var cadastroLivro = {
        titulo: 'A Revolucao dos Bichos',
        autor: 'George Orwell',
        isbn: '123456',
        ano: '1945',
        quantidade: '3'
      }
   
     cy.get('[data-cy="book-title"]').type(cadastroLivro.titulo);
     cy.get('[data-cy="book-author"]').type(cadastroLivro.autor);
     cy.get('[data-cy="book-isbn"]').type(cadastroLivro.isbn);
     cy.get('#category').select('Romance');
     cy.get('#category').should('have.value', 'Romance');
     cy.get('[data-cy="book-year"]').type(cadastroLivro.ano);
     //cy.get('#quantity').clear()
     cy.get('#quantity').clear().type(cadastroLivro.quantidade)
     cy.get('[data-cy="book-quantity"]').should('have.value', cadastroLivro.quantidade)
     cy.get('[data-cy="condition-used"]').check()
     cy.get('[data-cy="condition-used"]').should('be.checked')
     cy.get('[data-cy="condition-new"]').should('not.be.checked')
     cy.get('[data-cy="condition-good"]').should('not.be.checked')
     cy.get('#featured').check()
     cy.get('[data-cy="book-save"]').click()
     cy.get('[data-cy="book-message"]').should('have.text', 'Livro cadastrado com sucesso!')
    })


    
    it('Realizar cadastro de livro', () => {
     cy.get('[data-cy="nav-book-form"]').click();
     cy.get('[data-cy="book-title"]').type('1984');
     cy.get('[data-cy="book-author"]').type('George Orwell');
     cy.get('[data-cy="book-isbn"]').type('123456');
     cy.get('[data-cy="book-category"]').select('Educação');
     cy.get('[data-cy="book-year"]').type('1949');
     cy.get('[data-cy="book-category"]').select('Romance');
     cy.get('[data-cy="condition-used"]').check();
     cy.get('[data-cy="book-featured"]').check();
     cy.get('[data-cy="book-save"]').click();
     cy.get('[data-cy="book-message"]').should('have.text', 'Livro cadastrado com sucesso!')
    })


    it.only('Cadastrar livro usando fixture', () => {
        cy.get('[data-cy="nav-book-form"]').click();
        
          cy.fixture('livros').then((dadosLivros) => {
          const primeiroLivro = dadosLivros["Livro_1"];
          cy.get('#title').type(primeiroLivro.titulo);
          cy.get('#author').type(primeiroLivro.autor);
          cy.get('#isbn').type(primeiroLivro.isbn);
          cy.get('#category').select(primeiroLivro.categoria);
          cy.get('#year').type(primeiroLivro.ano);
          cy.get('#quantity').clear().type(primeiroLivro.quantidade)
          cy.get('#quantity').should('have.value', primeiroLivro.quantidade)
          })
        cy.get('[data-cy="condition-good"]').check()
        cy.get('[data-cy="condition-good"]').should('be.checked')
        cy.get('[data-cy="condition-new"]').should('not.be.checked')
        cy.get('[data-cy="condition-used"]').should('not.be.checked')
        cy.get('#featured').check();
        cy.get('[data-cy="book-save"]').click();
        cy.get('[data-cy="book-message"]').should('have.text', 'Livro cadastrado com sucesso!')
    });
});

