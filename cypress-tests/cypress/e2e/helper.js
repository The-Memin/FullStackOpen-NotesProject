
const TEST_USER = {
  name: 'TestUser',
  username: 'test-user',
  password: 'password123**'
}

const loginWith = ({ username, password }) => {
  cy.contains('log in').click()
  cy.get('#username').type(username)
  cy.get('#password').type(password)
  cy.get('#login-button').click()
}

const createNote = ({ content }) => {
  cy.contains('new note').click()
  cy.get('#note-input').type(content)
  cy.contains('save').click()
}

export {
  TEST_USER,
  loginWith,
  createNote
}