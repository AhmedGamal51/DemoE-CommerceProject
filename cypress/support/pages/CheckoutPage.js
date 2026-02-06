class CheckoutPage {

    verifyremoveitem() {
        cy.xpath('//*[@id="cart"]/div[1]/div[2]/div[1]/div[2]/button', { timeout: 15000 })
            .click()
    }

    confirmremoveorder() {
        cy.get('div[role="dialog"][data-state="open"]', { timeout: 10000 })
            .should('be.visible')
            .within(() => {
         cy.contains('button', 'Remove')
            .should('be.visible')
            .click()
  })
}

    fillBillingInfo() {
        cy.get('.bg-qa-clr > span', { timeout: 10000 })
            .should('be.visible')
            .type('John')

        cy.get('.bg-qa-clr > span', { timeout: 10000 })
            .should('be.visible')
            .type('Doe')

        cy.get('.bg-qa-clr > span', { timeout: 10000 })
            .should('be.visible')
            .type('10001')

        cy.wait(1000)
    }

    clckonbtntocontinue() {
       cy.get('.bg-qa-clr > span', { timeout: 10000 })
            .should('be.visible')
            .click()
        cy.wait(1000)
    }
 

    verifyOrderConfirmation() {
        cy.get('#checkout-overview > .mb-5', { timeout: 15000 })
            .should('have.text', 'Checkout: Overview')
        this.clckonbtntocontinue()
    }

    clickcontinueshopping() {
        cy.get('.text-lg', { timeout: 15000 })
            .should('have.text', 'Thank you for your order!')
        cy.get('#checkout-complete > .inline-flex', {timeout: 10000}).click()
    }

    completeFullCheckout() {
        this.verifyremoveitem()
        this.confirmremoveorder()
        this.fillBillingInfo()
        this.clckonbtntocontinue()
        this.verifyOrderConfirmation()
        this.clickcontinueshopping()
    }
}

export default new CheckoutPage();