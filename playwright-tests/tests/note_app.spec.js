const { test, expect, describe, beforeEach } = require('@playwright/test');
const { TEST_USER } = require('./constants');
const { loginWith, createNote } = require('./helper');

describe('Note app', () => {
    beforeEach(async ({ page, request }) => {
        await request.post('/api/testing/reset')
        await request.post('/api/users', {
            data:{
                name: TEST_USER.name,
                username: TEST_USER.username,
                password: TEST_USER.password
            }
        })
        await page.goto('/')
    })

    test('front page can be opened', async ({ page }) => {
        const locator = await page.getByText('Notes')
        await expect(locator).toBeVisible()
        await expect(page.getByText('2025 Guillermo/Software Engineer — Note App. Full Stack Open, Univ. de Helsinki.')).toBeVisible()
    })

    test('login form can be opened', async ({ page }) => {
        await page.getByRole('button', { name: 'log in' }).click()
        await expect(page.getByTestId('username')).toBeVisible()
        await expect(page.getByTestId('password')).toBeVisible()
    })

    test('user can login with correct credentials', async ({ page }) => {
        loginWith(page, TEST_USER.username, TEST_USER.password)
        await expect(page.getByText(`${TEST_USER.name} logged-in`)).toBeVisible()
    })

    test('login fails with wrong password', async ({ page }) => {
        await page.getByRole('button', { name: 'log in' }).click()
        await page.getByTestId('username').fill(TEST_USER.username)
        await page.getByTestId('password').fill('wrong')
        await page.getByRole('button', { name: 'login' }).click()

        const errorDiv = page.locator('.error')
        await expect(errorDiv).toContainText('Wrong credentials')
        await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')
        await expect(errorDiv).toHaveCSS('border-style', 'solid')
        await expect(page.getByText(`${TEST_USER.name} logged-in`)).not.toBeVisible()
    })

    describe('when logged in', () => {
        beforeEach(async( { page } ) => {
            loginWith(page, TEST_USER.username, TEST_USER.password)
        })

        test('a new note can be created', async ({ page }) => {
            createNote(page, 'a note created by playwright')
            await expect(page.getByText('a note created by playwright')).toBeVisible()
        })
        
        describe('and a note exists', () => {
            beforeEach(async ({ page }) => {
                createNote(page, 'another note created by playwright')
            })
            test('importance can be changed', async ({ page }) => {
                await page.getByRole('button', { name: 'make not important' }).click()
                await expect(page.getByRole('button', { name: 'make important' })).toBeVisible()
            })
        })

        describe('and several notes exists', () => {
            beforeEach(async ({ page }) => {
                await createNote(page, 'first note', true)
                await createNote(page, 'second note', true)
                await createNote(page, 'third note', true)
            })

            test('importance can be changed', async ({ page }) => {
                const otherNoteText = await page.getByText('second note')
                const otherdNoteElement = await otherNoteText.locator('..')
                
                await otherdNoteElement.getByRole('button', { name: 'make not important' }).click()
                await expect(otherdNoteElement.getByText('make important')).toBeVisible()
                })
            })
    })
})