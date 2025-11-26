/// <reference types="cypress" />

describe('E2E on AutomationExercise', () => {

    const username = 'DanishMasoodShaikh' // sets the username to use across tests
    let firstName = 'Danish'
    let lastName = 'Masood'
    const password = 'SomePassword123' // sets a reusable password

    const email = `${Date.now()}@gmail.com` // creates a unique email each time based on timestamp

    beforeEach(() => {

        cy.visit('https://automationexercise.com') // opens the homepage

    })

    it('Visit Home Page', () => {

        cy.get('a[href="/"]').should('be.visible').and('contain', 'Home') // checks if Home link is visible and has correct text

    })

    it('Register a New User', () => {

        cy.get('a[href="/login"]').click() // clicks on the Login link

        cy.get('[data-qa="signup-name"]').should('be.visible').type(username) // enters username in signup field

        cy.get('[data-qa="signup-email"]').type(email) // enters dynamic email in signup field

        cy.get('[data-qa="signup-button"]').click() // clicks Signup button

        cy.get('#id_gender1').check() // selects Male radio button

        cy.get('#password').type(password) // types in password

        cy.get('#days').select('5') // selects day of birth

        cy.get('#months').select('April') // selects month of birth

        cy.get('#years').select('1996') // selects year of birth

        cy.get('#first_name').type(firstName) // fills in first name

        cy.get('#last_name').type(lastName) // fills in last name

        cy.get('#address1').type('123 Automation Street') // fills in address line

        cy.get('#country').select('India') // selects country from dropdown

        cy.get('#state').type('Delhi') // enters state

        cy.get('#city').type('New Delhi') // enters city

        cy.get('#zipcode').type('110001') // enters postal code

        cy.get('#mobile_number').type('9876543210') // enters mobile number

        cy.get('[data-qa="create-account"]').click() // clicks on Create Account button

        cy.contains('Account Created!').should('exist') // verifies the success message exists

        cy.get('[data-qa="continue-button"]').click() // clicks Continue after account creation

        cy.contains(`Logged in as ${username}`).should('be.visible') // verifies user is logged in

    })

    it('Browse Products', () => {

        cy.get('a[href="/login"]').click() // clicks on the Login link

        cy.get('[data-qa="login-email"]').type(email) // enters email to log in

        cy.get('[data-qa="login-password"]').type(password) // enters password to log in

        cy.get('[data-qa="login-button"]').click() // clicks Login button

        cy.get('a[href="/products"]').click() // navigates to the Products page

        cy.url().should('include', '/products') // confirms current URL includes /products

        cy.get('.productinfo.text-center').first().should('be.visible') // checks that product cards are visible

    })

    it('Add Product to Cart', () => {

        cy.get('a[href="/login"]').click() // clicks on Login

        cy.get('[data-qa="login-email"]').type(email) // enters email

        cy.get('[data-qa="login-password"]').type(password) // enters password

        cy.get('[data-qa="login-button"]').click() // logs in

        cy.get('a[href="/products"]').click() // goes to Products page

        cy.get('.productinfo.text-center').first().trigger('mouseover') // hovers over first product

        cy.contains('Add to cart').click({ force: true }) // clicks Add to Cart using force

        cy.contains('View Cart').click() // clicks on View Cart button

        cy.url().should('include', '/view_cart') // confirms user is on cart page

    })

    it('Proceed to Checkout and Place Order', () => {

        cy.get('a[href="/login"]').click() // clicks login

        cy.get('[data-qa="login-email"]').type(email) // enters email

        cy.get('[data-qa="login-password"]').type(password) // enters password

        cy.get('[data-qa="login-button"]').click() // logs in

        cy.visit('https://automationexercise.com/view_cart') // directly goes to cart

        cy.contains('Proceed To Checkout').click() // clicks checkout button

        cy.contains('Your delivery address').should('exist') // checks that delivery address section is visible

        cy.get('textarea[name="message"]').type('Test order from Danish.') // types a custom order message

        cy.contains('Place Order').click() // clicks to place order

        cy.get('[name="name_on_card"]').type('Danish QA') // enters name on card

        cy.get('[name="card_number"]').type('4111111111111111') // enters dummy card number

        cy.get('[name="cvc"]').type('123') // enters CVC

        cy.get('[name="expiry_month"]').type('12') // enters expiry month

        cy.get('[name="expiry_year"]').type('2028') // enters expiry year

        cy.get('#submit').click() // submits the payment form

    })

    it('Delete Account and Verify', () => {

        cy.get('a[href="/login"]').click() // clicks Login

        cy.get('[data-qa="login-email"]').type(email) // types in email

        cy.get('[data-qa="login-password"]').type(password) // types in password

        cy.get('[data-qa="login-button"]').click() // clicks login

        cy.contains('Delete Account').click() // clicks Delete Account

        cy.contains('Account Deleted!').should('exist') // verifies success message

        cy.get('[data-qa="continue-button"]').click() // clicks Continue after deletion

    })



it.only('Should get dimensions of the image', () => 
  {
    cy.get('img[src^="/get_product_picture/"]')
    
    .each(($img) => {

      cy.wrap($img)

        .should('be.visible') // ensure each image is visible

        .then(($el) => {

          const img = $el[0]

          const naturalWidth = img.naturalWidth

          const naturalHeight = img.naturalHeight

          console.log(`Width: ${naturalWidth}, Height: ${naturalHeight}`)

          expect(naturalWidth, `Width of ${img.src}`).to.eq(268)

          expect(naturalHeight, `Height of ${img.src}`).to.eq(279)
        })
    })

   
  });


  

})
