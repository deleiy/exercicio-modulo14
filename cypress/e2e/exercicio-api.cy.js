describe('Automação de API - Usuários', () => {

  it('Deve cadastrar um usuário com sucesso', () => {
    cy.fixture('usuario').then((usuario) => {
      cy.criarUsuario(usuario).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body.message).to.eq('Cadastro realizado com sucesso')
      })
    })
  })

})
