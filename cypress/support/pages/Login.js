
class Login{
    visit() {
    cy.visit('/')
  }
    checknamefield() {
        cy.get('[name="email"]').should('be.visible').type('test@qabrains.com')
    }

    checkpasswordfield(){
        cy.get('[name="password"]').should('be.visible').type('Password123')
    }

    login(){
        cy.get('.btn-submit').click()
    }

    checksuccesslogin(){
        cy.get('.user-name').should('have.text','test@qabrains.com')
    }

}

export default new Login();
