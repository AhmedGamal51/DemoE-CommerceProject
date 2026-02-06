class SortingAndFavPage {

    verifyselectsorteditem() {
        cy.get('#product-sort > .flex > .inline-flex', { timeout: 15000 })
            .click()
        cy.contains('div[data-slot="command-item"]', 'High to Low (Price)')
            .should('be.visible')
            .click()
        cy.wait(2000)
    }

    verifyaddeditemtofavorite() {
        cy.get(':nth-child(1) > .absolute', { timeout: 10000 })
            .should('be.visible').click()
    }


    removefavoritepage() {
        cy.get('.user-name', { timeout: 10000 })
            .should('be.visible')
            .click()
        cy.contains('div[data-slot="dropdown-menu-item"]', 'Favorites')
            .should('be.visible')
            .click()
        cy.wait(1000)
        this.verifyaddeditemtofavorite()
    }
 

    sortingandadditemtofavorite() {
        this.verifyselectsorteditem()
        this.verifyaddeditemtofavorite()
        this.removefavoritepage()
    }
}

export default new SortingAndFavPage();