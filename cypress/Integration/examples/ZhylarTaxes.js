/// <reference types="cypress" />

describe('Configuration > Taxes Positive testcase.',  ()=> {

    var username = 'harshmishra.test+26@gmail.com'
    var password = 'Zhylar@123'
    var Taxname = `A_TAX${Date.now()}`
    var Taxdescription = 'THIS IS A LARGER DESCRIPTION'
    var Taxpercentage = 10
    var UdpTaxname = `Updated_TAX${Date.now()}`
    var UdpTaxdescription = 'THIS IS UPDATED DESCRIPTION'

    beforeEach(() => {

        cy.visit('https://staging.zhylar.com/login')

        // Adding Intercepts for Login
        cy.intercept('POST', '**/auth/login').as('loginRequest')

        // Adding Intercepts for TaxesMenu
        cy.intercept('GET','**/list_taxes').as('TaxesMenu')

        // Logging into  the account...
        cy.get('#cx-email').click().type(username)
        cy.get('#cx-password').click().type(password)
        cy.get('button').contains('Login').click()
        cy.wait('@loginRequest').its('response').its('statusCode').should('eq', 200)

        // Moving to Configuration Page
        cy.wait(3000)
        cy.get('#cx-menu-configuration').contains('Configuration').click()
        cy.wait(3000)
        cy.get('span.p-menuitem-text.ng-star-inserted').contains('Configuration')

        // Verifying Taxes hyperlink and Moving to the taxes
        cy.get('#cx-tax').contains('Taxes').click()
        cy.get('span.p-menuitem-text.ng-star-inserted').contains('Taxes')
        cy.wait('@TaxesMenu').its('response').its('statusCode').should('eq', 200) 
    })

    it('Test Case 01: Adding and verifying new tax.',()=>{

        // Adding Intercepts for TaxesName
        cy.intercept('POST','**/master/add_tax').as('TaxesName')

        // New Tax 
        cy.get('#new-tax > .p-ripple').contains('New Tax').click()
        cy.get('span.font-bold.white-space-nowrap').contains('Add Tax')


        // Adding in the Detail for tax and saving
        
        cy.get('#cx-taxName').should('be.visible').click().type(Taxname)
        cy.get('#cx-description').should('be.visible').click().type(Taxdescription)
        cy.get('input[name="percentage"]').should('be.visible').click({ force: true }).clear().type(Taxpercentage)  // use of force truce became essential.
        cy.get('button').contains('Save').click()

        // Calling new tax intercept

        cy.wait('@TaxesName').its('response.body').then((AddTaxResponse) => {
            expect(AddTaxResponse.taxName).to.eq(Taxname)
            
            expect(AddTaxResponse.taxPercentage).to.eq(Taxpercentage)

            expect(AddTaxResponse.description).to.eq(Taxdescription)

            expect(AddTaxResponse.isActive).to.be.true
        })
        
        // Verifying the Toasts
        cy.get('div.p-toast-message-content').find('.p-toast-summary').contains('Success')
        cy.get('div.p-toast-message-content').find('.p-toast-detail').contains('Tax added successfully')

        cy.wait(3000)
    })

    it('Test Case 02: Verifying Duplicate names of Taxes',()=>{

        // Adding Tax with duplicate name Tax 
        cy.get('#new-tax > .p-ripple').contains('New Tax').click()
        cy.get('span.font-bold.white-space-nowrap').contains('Add Tax')

        // Adding in the Detail for tax and saving
        cy.get('#cx-taxName').should('be.visible').click().type(Taxname)
        cy.get('#cx-description').should('be.visible').click().type(Taxdescription)
        cy.get('input[name="percentage"]').should('be.visible').click({ force: true }).clear().type(Taxpercentage)  // use of force truce became essential.
        cy.get('button').contains('Save').click()

        // Verifying the Error Toasts
        cy.get('div.p-toast-message-content').find('.p-toast-detail').contains('Tax name already exists')
    })

    it('Test Case 03: Updating added tax.',()=>{

        // Adding Intercepts for Updated TaxesName
        cy.intercept('PUT','**/master/edit_tax').as('UdpTaxesName')

        // Searching for the newly added Tax Name
        cy.get('#cx-search').click().type(Taxname)

        // Verifying the table on the page
        cy.get('table').contains('td', Taxname).parent('tr').within(() => {

            cy.contains('td', Taxpercentage)
            cy.contains('td', Taxdescription)
            cy.contains('td', 'Active')
            cy.get('button.p-button-icon-only').click()
        })

        cy.contains('li','Update').should('be.visible').click()

        // Verifying the Update Funtionality
        // Verifying that added elements have proper updates.

        cy.get('span.font-bold.white-space-nowrap').contains('Update Tax')
        cy.get('#cx-taxName').should('be.visible').should('have.value',Taxname)
        cy.get('#cx-description').should('be.visible').should('have.value',Taxdescription)
        cy.get('input[name="percentage"]').should('be.visible').should('have.value',Taxpercentage)

        // Updating with new values.
        
        cy.get('#cx-taxName').should('be.visible').click().clear().type(UdpTaxname)
        cy.get('#cx-description').should('be.visible').click().clear().type(UdpTaxdescription)
        cy.get('input[name="percentage"]').should('be.visible').should('be.disabled')
        cy.get('#cx-isActive').click({force : true })
        cy.get('button').contains('Save').click({force : true })
        cy.wait(3000)

        // calling the update intercepts 

        cy.wait('@UdpTaxesName').its('response').then((resp) => {
            expect(resp.statusCode).to.eq(200)
            expect(resp.body.taxName).to.eq(UdpTaxname)
            expect(resp.body.description).to.eq(UdpTaxdescription)
            expect(resp.body.isActive).to.be.false
        })

        // Verifying updated toast.

        cy.get('div.p-toast-message-content').find('.p-toast-summary').contains('Success')
        cy.get('div.p-toast-message-content').find('.p-toast-detail').contains('Tax Updated successfully')

        // Searching for the newly updated Tax Name
        cy.get('#cx-search').click().clear().type(UdpTaxname)

        // Verifying the table on the page
        cy.get('table').contains('td', UdpTaxname).parent('tr').within(() => {

            cy.contains('td', Taxpercentage)
            cy.contains('td', UdpTaxdescription)
            cy.contains('td', 'Inactive')
    
        })
    })


    it('Test Case 04 : Deleting Updated tax and verifying',()=>{

        // Adding Intercepts for Updated TaxesName
        cy.intercept('DELETE','**/master/delete_tax/**').as('DeletedTaxesName')

        cy.get('#cx-search').click().clear().type(UdpTaxname)
        cy.wait(3000)

        cy.get('table').contains('td', UdpTaxname).parent('tr').within(() => {

            cy.contains('td', Taxpercentage)
            cy.contains('td', UdpTaxdescription)
            cy.contains('td', 'Inactive')
            cy.get('button.p-button-icon-only').click()
        })
        cy.contains('li','Delete').should('be.visible').click()
        
        cy.get(`[placeholder="Type 'DELETE'"]`).click().type('DELETE')
        cy.get('button').contains('Delete').click()

        // Verifying the Toast
        cy.get('div.p-toast-message-content').find('.p-toast-summary').contains('Success')
        cy.get('div.p-toast-message-content').find('.p-toast-detail').contains('Tax deleted successfully') 

        // Calling the intercepts

        cy.wait('@DeletedTaxesName').its('response').then((deleteresp) => {
            expect(deleteresp.statusCode).to.eq(200)
            expect(deleteresp.body.message).to.eq('Tax Deleted Successfully')
        })
    })
})



