/// <reference types="cypress"/>
// suite / funcionalidade

describe('Buscar dispositivos', () => {


    //cenario 1 Nome do cenario
    it('Buscar dispositivos existende', () => {
        cy.request({
            method: 'GET',
            url: 'https://api.restful-api.dev/objects/3'
        }).then((resposta) => {
            // aqui vamos validar a resposta
            console.log('Minha resposta esperada', resposta)
            //validar o restorno
            expect(resposta.status).to.equal(200)
            expect(resposta.body.id).to.equal('3')
            expect(resposta.body.name).to.equal('Apple iPhone 12 Pro Max')

        })
    })
})

