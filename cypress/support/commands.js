// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('CadastrarReserva', (dados_cadastro) => {

    cy.request({
        method: "POST",
        url: "https://restful-booker.herokuapp.com/booking",
        body: dados_cadastro
    })
})

Cypress.Commands.add('AlterarReserva', (id_reserva,dados_atualizados,token) => {
    cy.request({
        method: "PUT",
        url: `https://restful-booker.herokuapp.com/booking/${id_reserva}`,
        body: dados_atualizados,
        headers: {
            Cookie: `token=${token}`
        }
    })
})