import { faker } from '@faker-js/faker';


export function gerarReserva() {
    return {
  "firstname": faker.person.firstName(),
  "lastname": faker.person.lastName(),
  "totalprice": 150,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2024-09-01",
    "checkout": "2024-09-10"
  },
  "additionalneeds": "Breakfast"
}

}export function AtualizaReserva() {
    return {
  "firstname": faker.person.firstName(),
  "lastname": faker.person.lastName(),
  "totalprice": 300,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2026-09-01",
    "checkout": "2026-09-10"
  },
  "additionalneeds": "Lunch"
}

}