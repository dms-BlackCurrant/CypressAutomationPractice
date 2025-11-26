///<reference types="cypress" />

/*
==================================================================================
Cypress Commands & Methods Used – UI Interaction & Assertions
 

- describe()                     : Defines a group of related test cases.
- it()                           : Defines a single test case.
- cy.visit(url)                  : Opens the given URL in the test browser.
- cy.get(selector)               : Selects a DOM element using a CSS selector.
- .check()                       : Checks a checkbox or radio button.
- .uncheck()                     : Unchecks a checkbox.
- .should(condition)             : Asserts a condition like visibility, value, checked state, etc.
- .and(condition)                : Chains another assertion to the previous one.
- .find(selector)                : Finds descendant elements matching the selector.
- .select(value)                 : Selects an option from a static dropdown.
- .type(text)                    : Types into an input field.
- .each(callback)                : Iterates over a set of elements.
- .wrap(element)                 : Wraps a DOM element so Cypress commands can be chained.
- .contains(text)                : Selects element that contains specific text.
==================================================================================
*/

describe('UI Command Testing', () => {

    // Test Case 1: Interacting with checkboxes (Checking / Unchecking)
    it('CheckBoxes > Checking / Unchecking / Group Checking', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit the test page

        cy.get('.right-align').contains('Checkbox Example')  // Verify section heading exists

        cy.get('#checkBoxOption1')  // Get first checkbox
            .check()  // Check it
            .should('be.checked')  // Verify it is checked
            .and('have.value', 'option1')  // Verify value

        cy.get('#checkBoxOption2')  // Get second checkbox
            .check()  // Check it
            .should('be.checked')  // Confirm it's checked
            .and('have.value', 'option2')  // Verify value
            .uncheck()  // Uncheck it
            .should('not.be.checked')  // Confirm it's unchecked

        cy.get("input[type='checkbox']")  // Select all checkboxes
            .check()  // Check all
            .should('be.checked')  // Confirm all are checked
            .uncheck()  // Uncheck all
            .should('not.be.checked')  // Confirm all are unchecked

        cy.get("input[type='checkbox']")  // Select all checkboxes again
            .check(['option1', 'option3'])  // Check specific ones using values
            .should('be.checked')  // Confirm they're checked
            .uncheck()  // Uncheck them
            .should('not.be.checked')  // Confirm they're unchecked
    })


    // Test Case 2: Interacting with static dropdowns
    it('Static DropDowns > Selecting / Verifying', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit test page

        cy.get('.cen-right-align').find('select')  // Get static dropdown
            .select('option2')  // Select by visible text
            .should('have.value', 'option2')  // Verify selected value
    })


    // Test Case 3: Interacting with dynamic dropdowns
    it('Dynamic DropDowns > Selecting / Verifying', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit test page

        cy.get('.cen-left-align').find('.inputs.ui-autocomplete-input')  // Get autocomplete input
            .type('ind')  // Type to filter suggestions

        cy.get('.ui-menu-item')  // Grab all dropdown suggestions
            .each(($el) => {
                if ($el.text() === 'India') {
                    cy.wrap($el).click()  // Click on India when found
                }
            })

        cy.get('.ui-autocomplete-input')  // Input field after selection
            .should('have.value', 'India')  // Confirm value is "India"
    })


    // Test Case 4: Verifying visibility and invisibility of elements
    it('Checks Visibility / Invisibility', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit page

        cy.get('#displayed-text').should('be.visible')  // Confirm input is visible

        cy.get('#hide-textbox').click()  // Hide the input field
        cy.get('#displayed-text').should('not.be.visible')  // Confirm it's hidden

        cy.get('#show-textbox').click()  // Show the input field
        cy.get('#displayed-text').should('be.visible')  // Confirm it's visible again
    })


    // Test Case 5: Interacting with radio buttons
    it('Checks / Group checks Radio Buttons', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')  // Visit page

        cy.get('#radio-btn-example').find('[value="radio1"]')  // Select first radio
            .should('have.value', 'radio1')  // Confirm value
            .and('not.be.checked')  // Confirm it's not checked initially
            .check()  // Check it
            .should('be.checked')  // Confirm it’s checked

        cy.get('#radio-btn-example').find('[value="radio2"]')  // Select second radio
            .check()  // Check it
            .should('be.checked')  // Confirm it’s checked
        cy.get('#radio-btn-example').find('[value="radio1"]').should('not.be.checked')  // First radio should be unchecked

        cy.get('#radio-btn-example').find('[value="radio3"]')  // Select third radio
            .check().should('be.checked')  // Check and assert
        cy.get('#radio-btn-example').find('[value="radio2"]').should('not.be.checked')  // Second radio should now be unchecked
    })

})
