import CheckoutPage from '../support/pages/CheckoutPage'
import Shopping from '../support/pages/HomePage'

describe('Checkout Flow Tests', () => {

  beforeEach(() => {
    cy.wait(2000) 
    Shopping.checkopeningfirstitem()
    Shopping.checkaddtocart()
    Shopping.checkopeningseconditem()
    Shopping.checkaddtocart()
  })

  it('verify complete checkout flow', () => {
    Shopping.checkopeningcartpage()
    CheckoutPage.completeFullCheckout()
  })
})