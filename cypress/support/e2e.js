import './commands'
import 'cypress-xpath'
import Login from './pages/Login'

before(() => {
  cy.clearCookies()
  cy.clearLocalStorage()
  cy.window().then((win) => {
    win.sessionStorage.clear()
  })

  Login.visit()
  Login.checknamefield()
  Login.checkpasswordfield()
  Login.login()
  cy.url({ timeout: 15000 }).should('not.include', '/login')
  cy.wait(3000) 
})

after(() => {
  cy.logout()
  cy.clearCookies()
  cy.clearLocalStorage()
  cy.window().then((win) => {
    win.sessionStorage.clear()
  })
})
