///<reference types='cypress' />

/*
==================================================================================
Cypress Methods & Keywords Used – Product & Logo Testing
==================================================================================

- describe()              : Groups related test cases together
- it()                    : Defines a single test case
- cy.visit(url)           : Navigates to the specified URL
- cy.get(selector)        : Selects elements with a given CSS selector
- .type(value)            : Types into an input element
- .wait(time)             : Waits for a specific duration
- .should(condition)      : Asserts a condition (visibility, count, text, etc.)
- .as(alias)              : Creates an alias to reference elements
- .find(selector)         : Finds child elements within a parent
- .eq(index)              : Selects element by its index
- .contains(text)         : Finds element containing specific text
- .click()                : Simulates a click action
- .each(callback)         : Iterates over a list of matched elements
- .wrap(element)          : Wraps a jQuery element for further Cypress chaining
- .then(callback)         : Executes a function when Cypress chain resolves
- cy.log(message)         : Logs messages to Cypress runner
- console.log/warn/error  : Logs to browser’s developer console
==================================================================================
*/

// ============================
// Test Suite: Add to Cart Flow
// ============================

describe('Finds a Product and Adds to Cart', () => {

    it('Searches > Verifies Result > Adds Items to Cart', () => {

        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/') // Open GreenKart homepage

        cy.get('.search-keyword').type('ca') // Type 'ca' into search bar

        cy.wait(2000) // Wait 2 seconds for filtered results to appear

        cy.get('.product:visible').should('have.length', 4) // Confirm that 4 visible products match the filter

        cy.get('.products').as('prod') // Alias for product container

        cy.get('@prod').find('.product').should('have.length', 4) // Check total 4 filtered product cards

        cy.get('@prod').should('be.visible')
                      .find('.product')
                      .eq(1)
                      .contains('ADD TO CART')
                      .click() // Click 'ADD TO CART' on the second product

        cy.get(':nth-child(3) > .product-action > button').click() // Click 'ADD TO CART' on the third product

        // Iterate through all products and add 'Cashews' if found
        cy.get('@prod').find('.product').each(($el) => {
            const textVegetable = $el.find('.product-name').text()
            if (textVegetable.includes('Cashews')) {
                cy.wrap($el).find('button').click()
            }
        })
    })
})

// ===========================
// Test Suite: Logo Validation
// ===========================

describe('Finds the Logo', () => { z

    it('Verifies logo parts and logs the text', () => {

        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/') // Visit homepage

        cy.get('.brand.greenlogo').contains('GREEN').click() // Click on GREEN part of logo

        cy.get('.redlogo').contains('KART').click() // Click on KART part of logo

        cy.get('.brand').should('have.text', 'GREENKART') // Verify full logo text

        cy.get('.brand').then((logovariable) => {
            cy.log(logovariable.text()) // Log full logo text to Cypress log
        })

        cy.log('THIS IS THE CY.LOG TEST') // Custom Cypress log

        console.log('Console.log test for cypress') // Log to browser dev tools
        console.warn('Console.warn test for cypress')
        console.error('Console.error test for cypress')
    })
})
