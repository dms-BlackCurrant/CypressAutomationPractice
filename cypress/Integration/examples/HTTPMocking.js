/// <reference types="cypress" />


/*
================================================================================
KEYWORDS / METHODS / ARGUMENTS USED:
================================================================================

- describe()                      : Defines the test suite block.
- it()                             : Defines an individual test case inside the suite.
- cy.visit(url)                    : Visits a given URL (application under test).
- cy.intercept(method, url, routeHandler) : Intercepts HTTP request based on method and URL; modifies or mocks it.
- method                           : HTTP method (e.g., 'GET') to match.
- url                              : URL pattern to match the outgoing request.
- req.url                          : Property to override the outgoing request URL.
- req.continue(callback)           : Continues the intercepted request optionally modifying it, handling response via callback.
- res.statusCode                   : Status code of the server response.
- as(aliasName)                    : Creates an alias for later reference (e.g., with cy.wait()).
- cy.get(selector)                 : Grabs an element based on a CSS selector.
- click()                          : Simulates a mouse click on the selected element.
- cy.wait(alias)                   : Waits for a network call or alias to complete before proceeding.
================================================================================
*/


describe('My First Test Suite', () => {   // Define the test suite named 'My First Test Suite'


    it('My First Test case', () => {   // Define the test case named 'My First Test case'


        cy.visit("https://rahulshettyacademy.com/angularAppdemo/")   // Visit the Angular application demo page


        cy.intercept(   // Intercept a GET API call to modify the outgoing request
            'GET',   // Match GET method
            'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty',   // Match the specific URL
            (req) => {   // Handle the intercepted request with an arrow function


                req.url = "https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=malhotra"   // Modify the outgoing URL to a different AuthorName


                req.continue((res) => {   // Continue the request and capture the response

                     // expect(res.statusCode).to.equal(403)   // (Commented) Optionally assert response status code if needed

                })

            }
            
        ).as("dummyUrl")   // Alias the intercepted call as 'dummyUrl'


        cy.get("button[class='btn btn-primary']").click()   // Click the button to trigger the API call


        cy.wait('@dummyUrl')   // Wait until the modified request completes


    })
})
