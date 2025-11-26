/// <reference types="cypress" />

/*
====================================================================
⚡ Cypress Methods & Keywords Used - Alert / Confirm / Windows
====================================================================
 
- describe()                   : Defines a test suite.
- it()                         : Declares a test case.
- cy.visit(url)                : Navigates to the given URL.
- cy.get(selector)             : Selects an element using a CSS selector.
- .click()                     : Clicks the selected DOM element.
- cy.on('window:alert', fn)    : Handles JavaScript alert popups.
- cy.on('window:confirm', fn)  : Handles JavaScript confirm popups.
- return false                 : Simulates clicking “Cancel” in a confirm box.
- .invoke('removeAttr', attr)  : Removes an attribute from a DOM element.
- cy.origin(domain, fn)        : Handles navigation to a different domain.
- .should('contain', text)     : Asserts that the selected element contains the given text.
- .then(callback)              : Accesses the resolved value from a Cypress command.
- .prop('attr')                : Gets a property (like href) from a DOM element.

====================================================================
*/

describe('Tests for Alerts', () => 
    {
        it('ALERT / CONFIRM / CANCEL Testing', () => 
        {
            cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit the practice page
    
            // Handling JavaScript Alert
            cy.get('#alertbtn').click()  // Click the alert button
    
            cy.on('window:alert', (str) =>  // Listen for the alert event
            {
                expect(str).to.equal('Hello , share this practice page and share your knowledge')  // Assert alert message
            })
    
            // Handling JavaScript Confirm and simulating "Cancel"
            cy.get('#confirmbtn').click()  // Click the confirm button
    
            cy.on('window:confirm', (str) =>  // Listen for the confirm event
            {
                expect(str).to.equal('Hello , Are you sure you want to confirm?')  // Assert confirm dialog text
                return false  // Simulate clicking "Cancel"
            })
        })
    
    
        it('Testing Child Window', () => 
        {
            cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit the practice page
    
            // Open a new tab in the same window by removing the 'target' attribute
            cy.get('#opentab').invoke('removeAttr', 'target').click()  // Forces link to open in same tab
    
            // Handle cross-origin navigation using cy.origin()
            cy.origin('https://www.qaclickacademy.com/', () =>  // Switch context to the new domain
            {
                cy.get('.navbar-nav > :nth-child(4) > a').click()  // Click "Courses" in navigation
                cy.get('.col-lg-5 > .section-title > h2').should('contain', 'Welcome to ')  // Assert heading content
            })
        })
    
    
        it('Grabbing the website by Attributes', () => 
        {
            cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit the practice page
    
            cy.get('#opentab').then((el) =>  // Get the open tab anchor element
            {
                const url = el.prop('href')  // Extract href (URL) using .prop()
    
                cy.visit(url)  // Navigate directly to the extracted URL
    
                cy.origin(url, () =>  // Use cy.origin() to handle new domain
                {
                    cy.get("div.sub-menu-bar a[href*='about']").click()  // Click on "About" link from sub-menu
                })
            })
        })
    })
    