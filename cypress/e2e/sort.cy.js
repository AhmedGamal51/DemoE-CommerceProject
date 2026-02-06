import CheckoutPage from '../support/pages/CheckoutPage'
import Shopping from '../support/pages/HomePage'
import Sort from '../support/pages/Sort'

describe('Sorting and Favorite Tests', () => {

  beforeEach(() => {
    cy.wait(2000) 
  })

  it('end-to-end: checkout -> sort -> add/remove favorite', () => {
    Shopping.checkopeningfirstitem()
    Shopping.checkaddtocart()
    Shopping.checkopeningseconditem()
    Shopping.checkaddtocart()
    Shopping.checkopeningcartpage()
    CheckoutPage.completeFullCheckout()
    Sort.sortingandadditemtofavorite()
  })

})