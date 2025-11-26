/// <reference types="cypress" />

/*
====================================
Cypress Methods & Keywords Used


- describe()         : Defines a test suite — a collection of test cases.
- it()               : Defines an individual test case within the suite.
- cy.visit()         : Navigates to a specified URL.
- cy.get()           : Selects a DOM element using a CSS selector.
- .click()           : Simulates a mouse click on the selected element.
- .type()            : Types text into an input field.
- .should()          : Asserts a condition (e.g., visibility, value, etc.).
- .each()            : Iterates over a list of elements and performs actions/assertions.
- .wrap()            : Wraps a jQuery element so you can use Cypress commands on it.
- .invoke()          : Calls a method on the previously yielded subject (e.g., get value of input).
- .eq()              : Selects an element at a specific index from a list.
- cy.contains()      : Finds elements containing specific text.
- Number()           : Converts a string to a number (used for indexing).
- const              : Declares block-scoped constants.
- [] (array)         : Used to group expected values for assertion.
- => (arrow function): Defines concise functions used in test logic.

====================================
*/

describe('Handles The Calendar', () => 
    {
    
        it('Test calendar by typing in the field', () => 
        {
            cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/offers')  // Navigate to the offers page
    
            cy.get('.react-Date-picker__calendar-button').click()  // Click the calendar icon/button
    
            cy.get('.react-Date-picker__inputGroup__month').should('be.visible').type('13')  // Type an invalid month (13) into the month input
    
            cy.get('.react-Date-picker__inputGroup__day').should('be.visible').type('04')  // Type '04' into the day input
    
            cy.get('.react-Date-picker__inputGroup__year').should('be.visible').type('2025')  // Type '2025' into the year input
    
        })
    
    
        it('Test calendar by calendar selector', () => 
        {
            cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/offers')  // Visit the offers page
    
            cy.get('.react-Date-picker__calendar-button').click()  // Open the calendar widget
    
            cy.get('.react-calendar__navigation__label').click()  // Click to change to year view
    
            cy.get('.react-calendar__navigation__label').click()  // Click again to change to decade view
    
            cy.get('.react-calendar__decade-view__years > :nth-child(6)').click()  // Select a year from the decade view
    
            cy.get('.react-calendar__year-view__months > :nth-child(2)').click()  // Select the second month (February)
    
            cy.get(':nth-child(18) > abbr').click()  // Select a specific date (based on layout index)
    
        })
    
    
        it('Verify date selection', () => 
        {
            const monthNumber = "6"  // Desired month (June)
    
            const date = "15"        // Desired date (15th)
    
            const year = "2027"      // Desired year (2027)
    
            const expectedList = [monthNumber, date, year]  // Expected values for comparison
    
            cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/offers")  // Open the test page
    
            cy.wait(5000)  // Wait for calendar component to be fully available
    
            cy.get(".react-date-picker__inputGroup").click()  // Click to open the calendar widget
    
            cy.get(".react-calendar__navigation__label").click()  // Open year selection
    
            cy.get(".react-calendar__navigation__label").click()  // Open decade selection
    
            cy.contains("button", year).click()  // Click on the year (2027)
    
            cy.get(".react-calendar__year-view__months__month").eq(Number(monthNumber) - 1).click()  // Select the month (June)
     
            cy.contains("abbr", date).click()  // Select the day (15th)
    
            // Assertion: check if the selected values match expected date parts
            cy.get(".react-date-picker__inputGroup__input").each(($el, index) => 
            {
                cy.wrap($el).invoke('val').should('eq', expectedList[index])  // Assert each input's value matches expected
            }) 
        })
    
    })

    