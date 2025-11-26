/// <reference types="cypress" />

/*
================================================================================
KEYWORDS / METHODS / ARGUMENTS USED:
================================================================================

- describe()      : Defines a test suite.
- it()            : Defines an individual test case.
- const           : Declares a constant variable used for storing static values.
- cy.visit(url)   : Navigates to the provided URL (here, the login page).
- cy.get(selector): Selects DOM elements using CSS selectors.
- .type(value)    : Types a given value into a selected input field.
- .contains(text) : Finds an element that contains the given text.
- .click()        : Clicks the selected element.
- .wait(ms)       : Waits for a specified number of milliseconds (for UI stabilization).
- .should(assertion): Makes an assertion about the state or content of an element.
- .as(aliasName)  : Assigns an alias to a selector to be reused later.
- .filter(selector): Filters DOM elements to match the given criteria.
- .then(callback) : Invokes a callback function after resolving the Cypress command chain.
- .wrap(element)  : Wraps a jQuery element so Cypress can chain commands on it.
- .eq(index)      : Gets a DOM element at a specific index in a collection.
- .each(callback) : Iterates through a set of matched elements.
- .find(selector) : Finds descendant elements of the current subject.
- expect()        : Used for assertions outside the Cypress command chain.
- .split(delimiter): Splits a string into an array based on the delimiter.
- .trim()         : Removes whitespace from both ends of a string.
================================================================================
*/


let productCred

describe('End to End ecommerce Test', function() {   // Define the test suite

    before(function() {   // Regular function needed here to access 'this.data'

        cy.fixture('example').then((data) => {   // Load data from example.json fixture

            this.data = data   // Store fixture data into test context
        })
    })


    it('Submit Order', function() {   // Define the test case

        const productName = "Samsung Note 8"   // Product name to search and add to cart

        const productName1 = this.data.productname01   // Another product name from fixture to add

        cy.visit(Cypress.env('url') + "/loginpagePractise/#")   // Visit login page using base URL from environment variables

        cy.get("#username").type(this.data.username)   // Type username into username field

        cy.get("#password").type(this.data.password)   // Type password into password field

        cy.contains("Sign In").click()   // Click the "Sign In" button

        cy.wait(2000)   // Wait for page navigation after sign in

        cy.contains("Shop Name").should('be.visible')   // Verify that "Shop Name" is visible after login

        cy.wait(3000)   // Extra wait to ensure products are fully loaded

        cy.get('.col-lg-3.col-md-6.mb-3').as('prodname')   // Alias product cards as 'prodname'

        cy.get('@prodname').should('have.length', 4)   // Check exactly 4 product cards are present


        cy.get('@prodname').filter(`:contains("${productName}")`)   // Filter to find Samsung Note 8 product

            .then(($element) => {   // Callback to work with the filtered element

                cy.wrap($element).should('have.length', 1)   // Ensure only one match is found

                cy.wrap($element).contains('button', 'Add').click()   // Click the "Add" button for Samsung Note 8

            })


        cy.get('@prodname').filter(`:contains("${productName1}")`)   // Filter to find the second product (e.g., Nokia Edge)

            .then(($element) => {   // Callback to handle second product

                cy.wrap($element).should('have.length', 1)   // Confirm one match for second product

                cy.wrap($element).contains('button', 'Add').click()   // Click "Add" for second product

            })


        cy.get('@prodname').eq(0).contains('button', 'Add').click()   // Add the first product in the list

        cy.get('a:contains("Checkout")').click()   // Click the "Checkout" link

        let sum = 0   // Initialize sum variable to total product prices

        cy.get("tr td:nth-child(4) strong").each(($el) => {   // Iterate over each price in the cart

            const amount = Number($el.text().split(" ")[1].trim())   // Extract and convert price to number

            sum += amount   // Add price to total sum

        })

        .then(() => {   // After iterating all prices

            expect(sum).to.be.lessThan(300000)   // Verify the total amount is less than 300000
 
        }) 

        cy.contains('button', 'Checkout').click()   // Click checkout button on cart page

        cy.get("#country").type("India")   // Type 'India' into the country input field

        cy.wait(4000)   // Wait for country suggestions to appear

        cy.get('.suggestions').find('ul').find('li').find('a').click()   // Click the first country suggestion

        cy.get(".btn-success").click()   // Click the purchase button to place order

        cy.get(".alert-success").should("contain", "Success")   // Verify success message appears after order placement

    })

})
