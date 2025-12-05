/// <reference types="cypress" />

describe('DemoQA + API Tests', () => {

  it('Validación completa UI + API + mensaje final', () => {

    // 🔥 Cargar archivo externo como si fuera un "feature"
    cy.fixture('formData.json').then((formData) => {

      cy.visit('https://demoqa.com/text-box')

      cy.get('#userName').should('be.visible').type(formData.name)
      cy.get('#userEmail').type(formData.email)
      cy.get('#currentAddress').type(formData.currentAddress)
      cy.get('#permanentAddress').type(formData.permanentAddress)

      cy.get('#submit').click()

      cy.get('#output #name').should('contain', `Name:${formData.name}`)
      cy.get('#output #email').should('contain', formData.email)
      cy.get('#output #currentAddress').should('contain', formData.currentAddress)
      cy.get('#output #permanentAddress').should('contain', formData.permanentAddress)

      // 👉 (Opcional) volver a guardar los datos en otro archivo si querés
      cy.writeFile('cypress/results/formDataResult.json', formData)

      const expectedResponse = {
        userId: 1,
        id: 1,
        title:
          "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        body:
          "quia et suscipit\n" +
          "suscipit recusandae consequuntur expedita et cum\n" +
          "reprehenderit molestiae ut ut quas totam\n" +
          "nostrum rerum est autem sunt rem eveniet architecto"
      }

      cy.request('https://jsonplaceholder.typicode.com/posts/1')
        .then((response) => {

          expect(response.status).to.eq(200)
          expect(response.body).to.have.all.keys('userId', 'id', 'title', 'body')
          expect(response.body.id).to.eq(1)
          expect(response.body).to.deep.equal(expectedResponse)

        })
        .then(() => {
          cy.log('All tests passed')
          console.log('All tests passed')
        })

    })

  })

})
