//CYPRESS METHODS USED :


// .visit()             =  Used to navigate to a specific URL in the browser.
// .contains()          =  Used to find elements containing specific text.
// .get()               =  Selects elements based on a CSS selector.
// .click()             = Simulates a click event on an element.
// .type()              =  Types input into a text field.
// .should()            =  Asserts that an element meets specific conditions (for example = visibility, checked, values).
// .check()             =  Checks a checkbox or a radio button.
// .uncheck()           =  Unchecks a checkbox.
// .select()            = Selects an option from a dropdown menu.
// describe             = Makes the Epics
// it                   = Makes tasks


describe('My First Test', () => 
{

  it('Visits the Cypress website and interacts with elements', () => {
    // Visit the URL of the Kitchen Sink example app
    cy.visit('https://example.cypress.io')
    

    // Ensure there is a link or text with the word "type" on the page
    cy.contains('type').click()  // Click on the 'type' link to navigate to the correct example


    // Find the email input field (this is inside the 'type' example page now)
    cy.get('.action-email').type('email@example.com')  // Type an email into the input field
  })

})


describe('Button Test', () => 
{
  it('Should check if a button is visible and clickable', () => {
    // Visit the example page
    cy.visit('https://example.cypress.io')
    

    // Ensure there is a button with text 'submit'
    cy.contains('submit').should('be.visible')  // Check if the button is visible
    

    // Click on the 'submit' button
    cy.contains('submit').click()  // Clicks the submit button
  })

})

describe('Checkbox Test', () => {
  it('Should check and uncheck a checkbox', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    

    // Check a checkbox
    cy.get('.action-checkboxes [type="checkbox"]').check()
      .should('be.checked')  // Verify the checkbox is checked
    

    // Uncheck the same checkbox
    cy.get('.action-checkboxes [type="checkbox"]').uncheck()
      .should('not.be.checked')  // Verify the checkbox is unchecked
  })

})


describe('Dropdown Test', () => {
  it('Should select an option from a dropdown', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    

    // Select an option from the dropdown and verify it's selected
    cy.get('.action-select').select('apples')
      .should('have.value', 'fr-apples')  // Check the selected option value
  })
})

