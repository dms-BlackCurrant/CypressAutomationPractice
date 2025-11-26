/*
============================================================
 Cypress Methods & Keywords Used - Mouse Hover Test
 
- describe()             : Defines a test suite.
- it()                   : Defines an individual test case.
- cy.visit()             : Navigates to a given URL.
- cy.get()               : Selects DOM elements based on a CSS selector.
- .invoke("show")        : Forces visibility of a hidden element by calling the jQuery `.show()` method.
- .click({ force: true }) : Forces a click even if the element is not visible or interactable.
- cy.contains()          : Selects elements that contain specific text.
- .click()               : Clicks the selected element.
- cy.url()               : Retrieves the current URL.
- .should('include')     : Asserts that the URL includes a specific substring.

============================================================
*/

describe('Handles Mouse Hover Events', () => 
    {
        it('Clicks on Top from the Mouse Hover Dropdown', () => 
        {
            cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit the automation practice site
    
            cy.get("div.mouse-hover-content")  // Select the mouse hover dropdown container
                .invoke("show")                // Force it to be visible using jQuery's .show()
                .click({ force: true })        // Click on the now-visible area forcibly
    
            cy.contains("Top").click()  // Find and click the "Top" link (click can't be chained after another click)
    
            cy.url().should('include','https://rahulshettyacademy.com/AutomationPractice/#top')  // Assert that URL contains '#top'
        })
    })
    