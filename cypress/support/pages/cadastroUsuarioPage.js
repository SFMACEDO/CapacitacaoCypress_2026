   
   class CadastroUsuarioPage {
    elementos = {
      nomeCompleto:'#reg-name',
      email: '#reg-email',
      senha:'#reg-pass',
      confirmarSenha:'#reg-confirm',
      telefone:'#reg-phone',
      perfil:'[data-cy="register-profile"]',
      notificacaoEmail:'[data-cy="notification-email"]',
      notificacaoSMS: '[data-cy="notification-sms"]',
      notificacaoNao:'[data-cy="notification-none"]',
      termos: '[data-cy="register-terms"]',
      criarConta: '[data-cy="register-submit"]',
      msgCadastroSucesso: '[data-cy="register-message"]'
      }
        
      preencherCampoNome(nome){
        cy.get(this.elementos.nomeCompleto).type(nome)
      }

      preencherCampoEmail(email){
        cy.get(this.elementos.email).type(email)
      }

      preencherCampoSenha(senha){
        cy.get(this.elementos.senha).type(senha)
      }

      preencherCampoConfirmarSenha(confSenha){
        cy.get(this.elementos.confirmarSenha).type(confSenha);
      }

      preencherCampoTelefone(telefone){
        cy.get(this.elementos.telefone).type(telefone)
      }

      preencherCampoPerfil(perfil){
        cy.get(this.elementos.perfil).select(perfil)
      }

      selecionarNotificacaoEmail(){
        cy.get(this.elementos.notificacaoEmail).click()
      }

      selecionarNotificacaoSms(){
        cy.get(this.elementos.notificacaoSMS).click()
      }

      selecionarNotificacaoNao(){
        cy.get(this.elementos.notificacaoNao).click()
      }

      selecionarTermos(){
        cy.get(this.elementos.termos).click()
      }

      clicarBotaoCriarConta(){
        cy.get(this.elementos.criarConta).click()
      }

      validarMsgSucesso(msg){
        cy.get(this.elementos.msgCadastroSucesso).should('have.text', msg)
      }

    } export default CadastroUsuarioPage