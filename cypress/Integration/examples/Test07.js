/// <reference types="cypress" />
/// <reference types='cypress-iframe' />  

import 'cypress-iframe'  // Imports cypress-iframe plugin for handling <iframe> elements

/*
=======================================================
 Cypress Methods, Keywords, and Plugin Usages


- describe()          : Defines a test suite (a group of related tests).
- it()                : Declares a single test case.
- cy.visit()          : Opens the target URL in the browser.
- cy.intercept()      : Intercepts HTTP requests and optionally aliases them for waiting.
- cy.wait()           : Pauses test execution until an alias or time duration completes.
- cy.frameLoaded()    : Verifies that an iframe has loaded (from `cypress-iframe` plugin).
- cy.iframe()         : Accesses the document inside an iframe (from `cypress-iframe` plugin).
- .find()              : Finds a child element inside the selected parent.
- .eq()               : Gets the element at the specified index in a set.
- .click()            : Simulates a mouse click on the element.
- .should()           : Asserts conditions such as element length, visibility, value, etc.
- .as()               : Creates an alias for elements or network calls for later use.
- npm install -D cypress-iframe : Installs the iframe plugin needed to interact with frames.

=======================================================
*/

describe('Handling Frames', () => 
{
    // To use IFRAMES within Cypress, the "cypress-iframe" plugin must be installed:
    // Run: npm install -D cypress-iframe

    it('Looks for a Frame and Automates tests within the webpage frames', () => 
    {
        cy.intercept("GET", "**/getconfig/*").as('getconfig')  // Intercept network request and alias it for later use

        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit the test page with an iframe

        cy.frameLoaded('#courses-iframe')  // Assert that the iframe with ID #courses-iframe is fully loaded

        cy.iframe().find("a[href*='mentorship']").eq(0).click()  // Access iframe content and click the first mentorship link

        cy.wait("@getconfig")  // Wait for intercepted request to complete
        cy.wait("@getconfig")  // Wait again (if there are two calls)

        // cy.wait(10000)  // (Commented) Could be used as a manual wait during debugging

        cy.iframe().find('h1.pricing-title').should('have.length', 2)  // Assert that two h1 elements with class pricing-title exist in iframe

    })
})
