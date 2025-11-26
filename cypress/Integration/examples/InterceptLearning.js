/// <reference types="cypress" />


/*
================================================================================
KEYWORDS / METHODS / ARGUMENTS USED:
================================================================================

- describe()                  : Defines the test suite.
- it()                        : Defines a single test case inside the suite.
- cy.visit(url)               : Navigates to the specified URL (application under test).
- cy.intercept(options, handler): Intercepts HTTP requests based on method and URL and mocks the response.
- method                      : HTTP method to match (e.g., 'GET').
- url                         : URL endpoint to match for interception.
- statusCode                  : HTTP status code to simulate in the mocked response.
- body                        : Mocked response body sent instead of server's actual response.
- as(aliasName)               : Creates an alias for the intercepted route to use with cy.wait().
- cy.get(selector)            : Selects a DOM element using a CSS selector.
- .click()                    : Simulates a click on the selected element.
- cy.wait(alias)              : Waits for a specific alias (like an intercepted API call) to complete.
- .then(callback)             : Executes a callback once the previous Cypress command resolves.
- .should(assertion)          : Asserts a condition about the selected element(s).
- request                     : Object containing information about the intercepted HTTP request.
- response                    : Object containing the mocked HTTP response returned.
================================================================================
*/


describe('Intercept', () => {   // Define the test suite for Intercept testing


    it('Handling InterCept', () => {   // Define the test case for intercepting network calls


        cy.visit("https://rahulshettyacademy.com/angularAppdemo/")   // Visit the Angular app demo page


        cy.intercept(   // Intercept the network call to the GetBook.php API

            {
                method: 'GET',   // Intercept GET method requests
                url: 'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty'   // Targeted URL to intercept
            },

            {
                statusCode: 200,   // Mock the response with status code 200 (success)
                body: [{          // Mock the response body with a single book record
                    "book_name": "RestAssured with Java",
                    "isbn": "RSU",
                    "aisle": "2301"
                }]
            }

        ).as('bookretrievals')   // Assign alias 'bookretrievals' to the intercept for later reference


        cy.get("button[class='btn btn-primary']").click()   // Click the button to trigger the API call


        cy.wait('@bookretrievals').then(({ request, response }) => {   // Wait for the intercepted request to complete

            cy.get('tr').should('have.length', response.body.length + 1)   // Assert that table rows = response items + 1 (header row)

        })


        cy.get('p').should('have.text', 'Oops only 1 Book available')   // Assert that the message indicating only 1 book is displayed


        // Note:
        // Length of the response array + 1 equals the number of rows in the HTML table (including header)
        // The 'Oops only 1 Book available' text confirms the UI reflects the mock response correctly


    })


})
