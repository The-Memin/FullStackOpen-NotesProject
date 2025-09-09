import { loginWith, createNote, TEST_USER } from './helper.js'

describe('Note app', () => {
  beforeEach(function() {
    cy.request('POST', '/api/testing/reset')
    const user = {
      name: TEST_USER.name,
      username: TEST_USER.username,
      password: TEST_USER.password
    }
    cy.request('POST', '/api/users/', user)
    cy.visit('http://localhost:5173')
  })

  it('front page can be opened', function() {
    cy.contains('Notes')
    cy.contains('2025 Guillermo/Software Engineer — Note App. Full Stack Open, Univ. de Helsinki.')
  })

  it('login form can be opened', function(){
    cy.login({ username: TEST_USER.username, password: TEST_USER.password })
    cy.contains('TestUser logged-in')
  })

  it('login fails with wrong password', function() {
    cy.contains('log in').click()
    cy.get('#username').type(TEST_USER.username)
    cy.get('#password').type('wrong')
    cy.get('#login-button').click()

    cy.get('.error')
      .should('contain', 'Wrong credentials')
      .and('have.css', 'color', 'rgb(255, 0, 0)')
      .and('have.css', 'border-style', 'solid')

    cy.get('html').should('not.contain', 'TestUser logged-in')
  })

  describe('when logged in', function() {
    beforeEach(function() {
      cy.login({ username: TEST_USER.username, password: TEST_USER.password })
    })

    it('a new note can be created', function() {
      cy.createNote({
        content: 'a note created by cypress',
        important: true
      })
      cy.contains('a note created by cypress')
    })

    describe('and a note exists', function () {
      beforeEach(function () {
        cy.createNote({
          content: 'another note cypress',
          important: true
        })
      })

      it('it can be made important', function () {
        cy.contains('another note cypress')
          .parent()
          .contains('make not important')
          .click()

        cy.contains('another note cypress')
          .parent()
          .contains('make important')
      })
    })

    describe('and several notes exist', function () {
      beforeEach(function () {
        cy.createNote({ content: 'first note', important: false })
        cy.createNote({ content: 'second note', important: false })
        cy.createNote({ content: 'third note', important: false })
      })

      it('one of those can be made important', function () {
        cy.contains('second note')
          .parent()
          .find('button')
          .as('theButton')

        cy.get('@theButton').click()

        cy.get('@theButton')
          .should('contain', 'make not important')
      })
    })
  })
})