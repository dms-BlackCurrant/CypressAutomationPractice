/// <reference types="cypress" />

/*
================================================================================
KEYWORDS / METHODS / ARGUMENTS USED:
================================================================================

- describe()          : Defines a test suite (a collection of test cases).
- it()                : Defines an individual test case.
- cy.request(method, url, body) : Sends an HTTP request (GET, POST, PUT, DELETE) to the specified URL with given body data.
- .then(callback)     : Executes a callback function after the previous command (here, after getting the response).
- expect(value)       : Assertion to check the expected condition for a value.
- .to.have.property(key, value) : Asserts that an object has a property with a specific value.
- .to.eq(value)       : Asserts that a value is equal to the expected value.

*/

describe('My First Test Suite',()=>
{   // Define the test suite

    it('My First Test case', ()=> 
    {   // Define the individual test case
  
      cy.request('POST', 'http://216.10.245.166/Library/Addbook.php', {   // Send POST request to the API endpoint
        "name": "Learn Appium Automation with Java",   // Body: Book name
        "isbn": "bcggsss",                             // Body: ISBN code
        "aisle": "22s7",                               // Body: Aisle number
        "author": "John foe"                           // Body: Author name

      }).then(function(response) {   // After receiving the response, execute callback
  
        expect(response.body).to.have.property("Msg", "successfully added")   // Assert that response body contains the success message
        expect(response.status).to.eq(200)   // Assert that response status code is 200 (Success)
      })
    })
})
