
import CadastroUsuarioPage from '../../support/pages/cadastroUsuarioPage';
import LoginPage from '../../support/pages/loginPage';

describe('Cadastro de usuario com page', () => {
    const loginPage = new LoginPage()
    const cadastroUsuarioPage = new CadastroUsuarioPage()

    beforeEach(() => {
        cy.visit('/')
    });

    it('Realizar cadastro de usuario', () => {
        loginPage.btnCadastrarUsuario();
        cy.fixture('usuarios').then((dadosUsuarios) => {
            const usuarioUm = dadosUsuarios ["Cadsastro"];
            cadastroUsuarioPage.preencherCampoNome(usuarioUm.nome)
            cadastroUsuarioPage.preencherCampoEmail(usuarioUm.email)
            cadastroUsuarioPage.preencherCampoSenha(usuarioUm.senha)
            cadastroUsuarioPage.preencherCampoConfirmarSenha(usuarioUm.senha)
            cadastroUsuarioPage.preencherCampoTelefone(usuarioUm.telefone)
            cadastroUsuarioPage.preencherCampoPerfil(usuarioUm.perfil)
            cadastroUsuarioPage.selecionarNotificacaoNao()
            cadastroUsuarioPage.selecionarTermos()
            cadastroUsuarioPage.clicarBotaoCriarConta()
            cadastroUsuarioPage.validarMsgSucesso('Cadastro realizado com sucesso! Você já pode entrar.')
        })
    });
});