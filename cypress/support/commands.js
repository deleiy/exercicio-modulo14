Cypress.Commands.add('criarUsuario', (usuario) => {
  cy.request({
    method: 'POST',
    url: '/usuarios',
    body: usuario,
    failOnStatusCode: false
  })
})
