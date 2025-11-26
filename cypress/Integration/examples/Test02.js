///<reference types='cypress' />

/*npx
==================================================================================
Cypress Methods & Keywords Used – Cart / Checkout Flow
==================================================================================
 
- describe()                  : Groups related test cases.
- it()                        : Defines a specific test case.
- cy.visit(url)               : Opens the specified URL in the browser.
- cy.get(selector)            : Selects DOM elements using a CSS selector.
- .click()                    : Clicks on the selected element.
- .contains(text)             : Selects an element that contains specified text.
- .invoke('text')             : Extracts text from an element.
- .then(callback)             : Executes a function after a Cypress command.
- .replace() / .trim()        : String cleanup methods used with invoke().
- .should('eq', value)        : Asserts strict equality (used for URL or text checks).
- .wait(milliseconds)         : Pauses execution for a specific time.
==================================================================================
*/

describe('Testing Cart Functionality', () => 
    { 
        it('Visits Webpage > Adds Item to Cart > Checks Out > Verifies Order', () => 
        {  
            cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/') // Visit GreenKart homepage
    
            cy.get(':nth-child(1) > .product-action').click() // Click 'ADD TO CART' for the first product
    
            // cy.get('.products').should('be.visible').eq(1).contains('ADD TO CART').click() 
            // Optional: Add second item (currently commented out)
    
            cy.get('.cart-icon > img').click() // Click cart icon to open cart view
    
            cy.get('button').contains('PROCEED TO CHECKOUT').click() // Click 'PROCEED TO CHECKOUT' button
    
            cy.get('button').contains('Place Order').click() // Click 'Place Order' button
    
            cy.get('button').contains('Proceed').click() // Click 'Proceed' to continue
    
            cy.get('.chkAgree').click() // Click checkbox to agree to terms
    
            cy.get('button').contains('Proceed').click() // Final confirmation click to complete the order
    
            // Assert success message
            cy.get('[style="color:green;font-size:25px"]')
              .contains("Thank you, your order has been placed successfully You'll be redirected to Home page shortly!!") // Check exact success message
    
            // Verify intermediate redirect to country page
            cy.url().should('eq', 'https://rahulshettyacademy.com/seleniumPractise/#/country') 
    
            cy.wait(3000) // Wait for redirect to complete
    
            // Verify final redirect back to homepage
            cy.url().should('eq', 'https://rahulshettyacademy.com/seleniumPractise/#/') 
        })
    })
    