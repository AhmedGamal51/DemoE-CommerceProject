class Shopping{
    
    checkopeningfirstitem() {
        cy.get(':nth-child(1) > .bg-gray-200 > .mx-auto', { timeout: 15000 }).should('be.visible').click()
        cy.get('.flex-col > .text-2xl', { timeout: 10000 }).should('have.text','Sample Shirt Name')
        cy.go('back')
    }

    checkaddtocart() {
        cy.get('.add-cart > .border', { timeout: 10000 }).should('be.visible').click()
        cy.wait(2000) 
    }

    checkopeningseconditem() {
        cy.get(':nth-child(6) > .bg-gray-200', { timeout: 15000 }).should('be.visible').click()
        cy.get('.flex-col > .text-2xl', { timeout: 10000 }).should('have.text','Sample Sunglass Name')
        cy.get('.mb-4 > .gap-1 > :nth-child(3)', { timeout: 10000 }).should('be.visible').click()
        cy.wait(2000) 
    }

    checkopeningcartpage() {
        cy.xpath('//*[@id="ecommerce-header"]/div/div/div/span', { timeout: 10000 })
        .should('be.visible')
        .click()
    }

    checkremoveitem() {
        cy.get(':nth-child(2) > .gap-5 > .mt-3 > .text-red-500').should('be.visible').click()
    }

    gotocheckoutpage() {
        cy.get('.bg-qa-clr > span').should('be.visible').click()
    }

    
}

export default new Shopping();