///<reference types="cypress"/>   
// suite / funcionalidade
// Cenario 1

//import { faker } from '@faker-js/faker';

const gerador = require('../fixtures/reserva_utils')

const dados_cadastro = require('../fixtures/cadastro_reserva.json')
const dados_atualizados = require('../fixtures/cadastro_atualizado.json')

describe('Cadastrar reserva', () => {


    let token

    before(() => {
        console.log('chamado antes de tudo')

        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/auth",
            body: {
                "username": "admin",
                "password": "password123"
            }
        }).then((resposta) => {
            token = resposta.body.token

        })
    })

    it('cadastrar reserva com sucesso', () => {

        const dados_cadastro = gerador.gerarReserva()

        cy.CadastrarReserva(dados_cadastro)
            .then((resposta) => {
                expect(resposta.status).to.equal(200)
                expect(resposta.body.bookingid).not.be.NaN
                expect(resposta.body.booking.firstname).to.equal(dados_cadastro.firstname)
                expect(resposta.body.booking.lastname).to.equal(dados_cadastro.lastname)
            })
    })

    it('Alterar reserva', () => {

        const dados_cadastro = gerador.gerarReserva()
        const dados_atualizados = gerador.AtualizaReserva()

        cy.CadastrarReserva(dados_cadastro)
            .then((resposta) => {
                expect(resposta.status).to.equal(200)

                const id_reserva = resposta.body.bookingid

                cy.AlterarReserva(id_reserva, dados_atualizados, token)
                    .then((resposta) => {
                        expect(resposta.status).to.equal(200)
                        expect(resposta.body.firstname).to.equal(dados_atualizados.firstname)
                        expect(resposta.body.lastname).to.equal(dados_atualizados.lastname)
                    })
            })
    })

    it('Deletar reserva', () => {


        cy.CadastrarReserva(dados_cadastro)
            .then((resposta) => {
                expect(resposta.status).to.equal(200)

                const id_reserva = resposta.body.bookingid

                cy.request({
                    method: "DELETE",
                    url: `https://restful-booker.herokuapp.com/booking/${id_reserva}`,
                    headers: {
                        Cookie: `token=${token}`
                    }
                })
                    .then((resposta) => {
                        expect(resposta.status).to.equal(201)
                        // expect(resposta.body.firstname).to.equal(dados_atualizados.firstname)
                    })
            })
    })

})
