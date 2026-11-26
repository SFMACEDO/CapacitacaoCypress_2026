
describe('Biblioteca', () => {
  beforeEach(() => {
   //cy.visit('http://127.0.0.1:5500/Biblioteca_QA_Cypress%20(2)/Biblioteca_QA_Cypress/Biblioteca_QA_Cypress/index.html')
   cy.visit('index.html')
   //cy.login();
  });


  it('Validar login', () => {
    var login ={
      email: 'qa@biblioteca.com',
      senha: 'Cypress123!',
      enter: 'entrar'
    }
    cy.get('input[id="login-email"]').type(login.email)
    cy.get('input[id="login-password"]').type(login.senha)
    cy.get('button[data-cy="login-submit"]').click()
    cy.get('[data-cy="current-user"]').should('have.text', 'QA Demonstração')
    cy.get('[data-cy="logout-button"]').should('be.visible')
    cy.get('[data-cy="logout-button"]').click()
    cy.get('#login-panel > h2').should('have.text', 'Acesse sua conta')
    })



  it('Realizar cadastro de usuario', () => {
    cy.get('[data-cy="tab-register"]').click()
    cy.get('[data-cy="register-name"]').type('Silas');
    cy.get('[data-cy="register-email"]').type('sfmacedo@minsait.com');
    cy.get('[data-cy="register-password"]').type('Cypress123');
    cy.get('[data-cy="register-confirm-password"]').type('Cypress123');
    cy.get('[data-cy="register-phone"]').type('13999888777');
    cy.get('[data-cy="register-profile"]').select('leitor');
    cy.get('[data-cy="register-terms"]').check();
    cy.get('[data-cy="register-submit"]').click();
    cy.get('[data-cy="register-message"]').should('have.text', 'Cadastro realizado com sucesso! Você já pode entrar.')
    cy.get('[data-cy="register-message"]').should('be.visible')
  })



  it('Realizar login com email invalido', () => {
    cy.get('input[id="login-email"]').type('teste@biblioteca.com')
    cy.get('input[id="login-password"]').type('Cypress123!')
    cy.get('button[data-cy="login-submit"]').click() 
    cy.get('#login-msg').should('be.visible')
    cy.get('#login-msg').should('have.text', 'E-mail ou senha inválidos.')
  });


  it('Realizar login valido usando Fixtures', () => {
    cy.fixture('usuarios').then((dadosUsuarios) => {
      const usuario = dadosUsuarios["Valido"];
      cy.get('input[id="login-email"]').type(usuario.email)
      cy.get('input[id="login-password"]').type(usuario.senha)
    })
    cy.get('button[data-cy="login-submit"]').click() 
    cy.get('[data-cy="current-user"]').should('have.text', 'QA Demonstração')
    cy.get('[data-cy="logout-button"]').should('be.visible')
  });


    it('Realizar login invalido usando Fixtures', () => {
    cy.fixture('usuarios').then((dadosUsuariosInvalidos) => {
      const usuarioInvalido = dadosUsuariosInvalidos["Invalido"];
      cy.get('#login-email').type(usuarioInvalido.email)
      cy.get('input[id="login-password"]').type(usuarioInvalido.senha)
    })
    cy.get('button[data-cy="login-submit"]').click() 
    cy.get('#login-msg').should('be.visible')
    cy.get('#login-msg').should('have.text', 'E-mail ou senha inválidos.')
  });

/*
  it.only('Realizar login valido usando Fixtures e command', () => {
    cy.login();
  });
*/




})