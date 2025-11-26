/// <reference types="cypress" />

/*
===============================================================
 Cypress Methods & Keywords Used - Web Table Handling


- describe()             : Defines a test suite (group of tests).
- it()                   : Defines an individual test case.
- cy.visit()             : Navigates to the specified URL.
- cy.get()               : Selects DOM elements using CSS selectors.
- .find()                : Finds child elements within a selected element.
- .each()                : Iterates through a collection of elements.
- .text()                : Retrieves the text content of a selected element.
- .includes()            : Checks if a string contains a substring.
- .eq(index)             : Gets the element at the given index.
- .next()                : Gets the immediate next sibling of an element.
- .then()                : Accesses a resolved value from a previous Cypress command.
- expect().to.equal()    : Asserts that a value equals another value.

===============================================================
*/ 

describe('Web Table Handling', function() 
{
    it('Finds the 2nd column in a table, matches "Python", and verifies the price is 25', function() 
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")  // Visit the test site

        cy.get('table[name="courses"]')  // Select the table by name attribute
            .find("tr td:nth-child(2)")  // Target the second column (Course names)
            .each(($el, index, $list) => 
            {
                const courseText = $el.text()  // Get the text of the current course cell

                if (courseText.includes("Python"))  // Check if course is "Python"
                {
                    cy.get("table[name='courses'] tr td:nth-child(2)")
                        .eq(index)               // Get the same course cell again by index
                        .next()                  // Get the adjacent cell (price column)
                        .then((priceCell) => 
                        {
                            const priceText = priceCell.text()  // Extract text from price cell
                            expect(priceText).to.equal('25')    // Assert that price equals '25'
                        })
                }
            })
    })
})
