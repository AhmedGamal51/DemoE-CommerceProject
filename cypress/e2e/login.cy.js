import Login from '../support/pages/Login'

describe('Login Page', () => {
  it('verify user login successfully', () => {
    // Login is now handled globally in support/e2e.js
    // Just verify we're logged in
    cy.url().should('not.include', '/login')
  })
})