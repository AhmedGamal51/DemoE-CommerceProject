import Shopping from '../support/pages/HomePage'


describe('Shopping Tests', () => {
  // Login is now handled globally in support/e2e.js

  it('verify user add items successfully', () => {
    cy.wait(2000) // Additional wait for page elements to load
    Shopping.checkopeningfirstitem()
    Shopping.checkaddtocart()
    Shopping.checkopeningseconditem()
    Shopping.checkaddtocart()
    Shopping.checkopeningcartpage()
  })


})
