# Biblioteca QA — aplicação didática para Cypress

## Executar
Abra `index.html` diretamente no navegador ou use o Live Server do VS Code.
Usuário de demonstração: `qa@biblioteca.com` / `Cypress123!`

## Funcionalidades
- Cadastro de usuário com validações, confirmação de senha, perfil, radio buttons e aceite de termos.
- Login e logout, com mensagens de erro e sucesso.
- Catálogo com pesquisa e filtro por disponibilidade.
- Cadastro, edição e exclusão de livros.
- Empréstimo e devolução, com data e prazo.
- Dados persistidos no `localStorage`.

## Cypress
Os principais elementos possuem atributos `data-cy` para seletores estáveis.

Exemplo de configuração (ajuste a porta conforme seu Live Server):
```js
const { defineConfig } = require('cypress')
module.exports = defineConfig({
  e2e: { baseUrl: 'http://127.0.0.1:5500' }
})
```

Exemplo de teste:
```js
describe('Login Biblioteca', () => {
  it('entra com usuário de demonstração', () => {
    cy.visit('/')
    cy.get('[data-cy="login-email"]').type('qa@biblioteca.com')
    cy.get('[data-cy="login-password"]').type('Cypress123!')
    cy.get('[data-cy="login-submit"]').click()
    cy.get('[data-cy="nav-books"]').should('be.visible')
  })
})
```

## Reset
No DevTools > Application > Local Storage, remova a chave `bibliotecaQA.v1` e recarregue a página.

## Limitação
Aplicação front-end para treinamento: não possui backend, banco de dados real ou autenticação segura. Não use dados reais/confidenciais.
