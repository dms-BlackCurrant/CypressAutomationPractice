/// <reference types="cypress" />

describe('E2E Tests on AutomationExercise', () => {

    const username = 'DanishMasoodShaikh'
  
    const firstName = 'Danish'
  
    const lastName = 'Masood'
  
    const password = 'SomePassword123'
  
    const email = `${Date.now()}@gmail.com`
  
    const existingEmail = 'existinguser@test.com'

  
    beforeEach(() => {
      
      cy.visit('https://automationexercise.com')
    })
  
  
    it('Test Case 1: Register a New User', () => {

      cy.visit('https://automationexercise.com')

      cy.get('body').should('contain.text', 'Automation')

      cy.get('a[href="/login"]').click()

      cy.contains('New User Signup!').should('be.visible')

      cy.get('[data-qa="signup-name"]').type('DanishMasoodShaikh')

      cy.get('[data-qa="signup-email"]').type(email)

      cy.get('[data-qa="signup-button"]').click()

      cy.contains('Enter Account Information').should('be.visible')

      cy.get('#id_gender1').check()

      cy.get('#password').type('SomePassword123')

      cy.get('#days').select('5')

      cy.get('#months').select('April')

      cy.get('#years').select('1996')

      cy.get('#newsletter').check()

      cy.get('#optin').check()

      cy.get('#first_name').type(firstName)

      cy.get('#last_name').type(lastName)

      cy.get('#company').type('Automation Co.')

      cy.get('#address1').type('123 Automation Street')

      cy.get('#address2').type('Suite 456')

      cy.get('#country').select('India')

      cy.get('#state').type('Delhi')

      cy.get('#city').type('New Delhi')

      cy.get('#zipcode').type('110001')

      cy.get('#mobile_number').type('9876543210')

      cy.get('[data-qa="create-account"]').click()

      cy.contains('Account Created!').should('be.visible')

      cy.get('[data-qa="continue-button"]').click().wait(3000)

      cy.contains('Logged in as DanishMasoodShaikh').should('be.visible')

      cy.contains('Delete Account').click().wait(2000)

      cy.contains('Account Deleted!').should('be.visible')

      cy.get('[data-qa="continue-button"]').click()
    })
  
  
  
    it('Test Case 2: Login User with correct credentials', () => {
    
      cy.get('a[href="/login"]').click()
    
      cy.get('[data-qa="login-email"]').type(email)
    
      cy.get('[data-qa="login-password"]').type(password)
    
      cy.get('[data-qa="login-button"]').click()
    
      cy.contains(`Logged in as ${username}`).should('be.visible')
    })  
  
  
  
    it('Test Case 3: Login User with incorrect credentials', () => {
    
      cy.get('a[href="/login"]').click()
    
      cy.get('[data-qa="login-email"]').type('wrong@test.com')
    
      cy.get('[data-qa="login-password"]').type('wrongPassword')
    
      cy.get('[data-qa="login-button"]').click()
    
      cy.contains('Your email or password is incorrect!').should('be.visible')
    })
  
  
  
    it('Test Case 4: Logout User', () => {
    
      cy.get('a[href="/login"]').click()
    
      cy.get('[data-qa="login-email"]').type(email)
    
      cy.get('[data-qa="login-password"]').type(password)
    
      cy.get('[data-qa="login-button"]').click()
    
      cy.get('a[href="/logout"]').click()
    
      cy.url().should('include', '/login')
    })
  
  
  
    it('Test Case 5: Register User with existing email', () => {

      cy.get('a[href="/login"]').click()
  
      cy.get('[data-qa="signup-name"]').type('Existing User')
  
      cy.get('[data-qa="signup-email"]').type(existingEmail)
  
      cy.get('[data-qa="signup-button"]').click()
  
      cy.contains('Email Address already exist!').should('be.visible')

    })
     
  
  
    
    it('Test Case 6: Submit Contact Us Form', () => {

      cy.get('a[href="/contact_us"]').click()
  
      cy.get('[data-qa="name"]').type('Danish')
  
      cy.get('[data-qa="email"]').type('danish@example.com')
  
      cy.get('[data-qa="subject"]').type('Test Subject')
  
      cy.get('[data-qa="message"]').type('This is a test message.')
  
      cy.get('[name="upload_file"]').attachFile('testfile.txt')
  
      cy.get('[data-qa="submit-button"]').click()
  
      cy.on('window:alert', (text) => {

        expect(text).to.contains('Success! Your details have been submitted successfully.')

      })
    })
  
  
  
    it('Test Case 7: Verify Test Cases Page', () => {

      cy.get('a[href="/test_cases"]').click()
    
      cy.url().should('include', '/test_cases')
    
      cy.contains('Test Cases').should('be.visible')
    })
  
  
  
    it('Test Case 8: Verify All Products and Product Detail Page', () => {

      cy.get('a[href="/products"]').click()
    
      cy.url().should('include', '/products')
  
      cy.get('.productinfo.text-center').first().click()
      
      cy.get('.product-information').should('be.visible')
    })
  
  
  
    it('Test Case 9: Search Product', () => {

      cy.get('a[href="/products"]').click()
    
      cy.get('#search_product').type('Top')
    
      cy.get('#submit_search').click()
    
      cy.contains('Searched Products').should('be.visible')
    })
  
  
  
    it('Test Case 10: Verify Subscription in Home Page', () => {

      cy.get('#susbscribe_email').type('danish@example.com')
    
      cy.get('#subscribe').click()
    
      cy.contains('You have been successfully subscribed!').should('be.visible')
    })
  
  
  
    it('Test Case 11: Verify Subscription in Cart Page', () => {

      cy.get('a[href="/view_cart"]').click()
    
      cy.scrollTo('bottom')
    
      cy.get('#subscribe_email').type('danish@example.com')
    
      cy.get('#subscribe').click()
    
      cy.contains('You have been successfully subscribed!').should('be.visible')
    })
  
  
  
    it('Test Case 12: Add Products in Cart', () => {

      cy.get('a[href="/products"]').click()
    
      cy.get('.productinfo.text-center').first().trigger('mouseover')
    
      cy.contains('Add to cart').click({ force: true })
    
      cy.contains('View Cart').click()
    
      cy.url().should('include', '/view_cart')
    
      cy.get('.cart_info').should('be.visible')
    })
  
  
  
    it('Test Case 13: Verify Product Quantity in Cart', () => {
      cy.get('a[href="/products"]').click()
  
      cy.get('.productinfo.text-center').first().click()
  
      cy.get('#quantity').clear().type('4')
  
      cy.get('.cart').click()
  
      cy.get('a[href="/view_cart"]').click()
  
      cy.get('.cart_quantity').should('contain', '4')
    })
  
  
  
  it('Test Case 14: Place Order: Register while Checkout', () => {
      cy.get('a[href="/products"]').click()
  
      cy.get('.productinfo.text-center').first().trigger('mouseover')
  
      cy.contains('Add to cart').click({ force: true })
  
      cy.contains('View Cart').click()
  
      cy.contains('Proceed To Checkout').click()
  
      cy.get('a[href="/login"]').click()
  
      cy.get('[data-qa="signup-name"]').type('NewUser')
  
      cy.get('[data-qa="signup-email"]').type(`newuser${Date.now()}@test.com`)
  
      cy.get('[data-qa="signup-button"]').click()
  
      cy.get('#id_gender1').check()
  
      cy.get('#password').type('NewPass123')
  
      cy.get('#days').select('10')
  
      cy.get('#months').select('May')
  
      cy.get('#years').select('1995')
  
      cy.get('#first_name').type('New')
  
      cy.get('#last_name').type('User')
  
      cy.get('#address1').type('456 New Street')
  
      cy.get('#country').select('United States')
  
      cy.get('#state').type('New York')
  
      cy.get('#city').type('New York')
  
      cy.get('#zipcode').type('10001')
  
      cy.get('#mobile_number').type('1234567890')
  
      cy.get('[data-qa="create-account"]').click()
  
      cy.contains('Account Created!').should('be.visible')
  
      cy.get('[data-qa="continue-button"]').click()
  
      cy.contains('Cart').click()
  
      cy.contains('Proceed To Checkout').click()
  
      cy.get('textarea[name="message"]').type('Place order test')
  
      cy.contains('Place Order').click()
  })
  
  
  
  it('Test Case 15: Place Order: Register before Checkout', () => {
      cy.get('a[href="/login"]').click()
  
      cy.get('[data-qa="signup-name"]').type('AnotherUser')
  
      cy.get('[data-qa="signup-email"]').type(`anotheruser${Date.now()}@test.com`)
  
      cy.get('[data-qa="signup-button"]').click()
  
      cy.get('#id_gender1').check()
  
      cy.get('#password').type('AnotherPass123')
      
      cy.get('#days').select('15')
      
      cy.get('#months').select('June')
      
      cy.get('#years').select('1990')
      
      cy.get('#first_name').type('Another')
      
      cy.get('#last_name').type('User')
      
      cy.get('#address1').type('789 Another Street')
      
      cy.get('#country').select('Canada')
      
      cy.get('#state').type('Ontario')
       
      cy.get('#city').type('Toronto')
       
      cy.get('#zipcode').type('A1B2C3')         
      
      cy.get('#mobile_number').type('2345678901')
      
      cy.get('[data-qa="create-account"]').click()
      
      cy.contains('Account Created!').should('be.visible')
      
      cy.get('[data-qa="continue-button"]').click()
      
      cy.get('a[href="/products"]').click()
      
      cy.get('.productinfo.text-center').first().trigger('mouseover')
      
      cy.contains('Add to cart').click({ force: true })
      
      cy.contains('View Cart').click()
      
      cy.contains('Proceed To Checkout').click()
      
      cy.get('textarea[name="message"]').type('Order placement after registration')
      
      cy.contains('Place Order').click()
  })
  
  
  
  it('Test Case 16: Place Order: Login before Checkout', () => {
    
    cy.get('a[href="/login"]').click()
      
    cy.get('[data-qa="login-email"]').type(email)
    
    cy.get('[data-qa="login-password"]').type(password)
    
    cy.get('[data-qa="login-button"]').click()
    
    cy.get('a[href="/products"]').click()
    
    cy.get('.productinfo.text-center').first().trigger('mouseover')
    
    cy.contains('Add to cart').click({ force: true })
    
    cy.contains('View Cart').click()
    
    cy.contains('Proceed To Checkout').click()
    
    cy.get('textarea[name="message"]').type('Logged-in checkout order')
    
    cy.contains('Place Order').click()
  })
  
  
  
  it('Test Case 17: Remove Products From Cart', () => {

    cy.get('a[href="/products"]').click()
    
    cy.get('.productinfo.text-center').first().trigger('mouseover')
    
    cy.contains('Add to cart').click({ force: true })
    
    cy.contains('View Cart').click()
    
    cy.get('.cart_quantity_delete').first().click()
    
    cy.contains('Cart is empty!').should('exist')
  })

  
  
  
  it('Test Case 18: View Category Products', () => {

    cy.get('.left-sidebar').contains('Women').click()
    
    cy.get('.panel-collapse.in .panel-body').contains('Dress').click()
    
    cy.get('.title.text-center').should('contain', 'Women - Dress Products')
  })
  
  
  
  it('Test Case 19: View & Cart Brand Products', () => {

    cy.get('.brands_products').contains('Polo').click()
    
    cy.get('.title.text-center').should('contain', 'Brand - Polo Products')
    
    cy.get('.productinfo.text-center').first().trigger('mouseover')
    
    cy.contains('Add to cart').click({ force: true })
    
    cy.contains('View Cart').click()
    
    cy.get('.cart_info').should('be.visible')
  })
  
  
  
  it('Test Case 20: Search Products and Verify Cart After Login', () => {

    cy.get('input#search_product').type('dress')
    
    cy.get('#submit_search').click()
    
    cy.get('.productinfo.text-center').first().trigger('mouseover')
    
    cy.contains('Add to cart').click({ force: true })
    
    cy.contains('View Cart').click()
    
    cy.get('a[href="/login"]').click()
    
    cy.get('[data-qa="login-email"]').type(email)
    
    cy.get('[data-qa="login-password"]').type(password)
    
    cy.get('[data-qa="login-button"]').click()
    
    cy.get('a[href="/view_cart"]').click()
    
    cy.get('.cart_info').should('be.visible')
  })
  
  
   it('Test Case 21: Add review on product', () => {

    cy.get('a[href="/products"]').click()
    
    cy.get('.productinfo.text-center').first().click()
    
    cy.get('#name').type('Danish')
    
    cy.get('#email').type('danish@test.com')
    
    cy.get('#review').type('This is a great product!')
    
    cy.get('#button-review').click()
    
    cy.contains('Thank you for your review.').should('exist')
  })
  
  
  
  it('Test Case 22: Add to cart from Recommended items', () => {
    cy.scrollTo('bottom')
    
    cy.contains('Recommended items').should('be.visible')
    
    cy.get('.recommended_items .productinfo.text-center').first().trigger('mouseover')
    
    cy.get('.recommended_items .productinfo.text-center').first().contains('Add to cart').click({ force: true })
    
    cy.contains('View Cart').click()
    
    cy.get('.cart_info').should('be.visible')
  })
  
  
  
  it('Test Case 23: Verify address details in checkout page', () => {
    cy.get('a[href="/login"]').click()
    
    cy.get('[data-qa="login-email"]').type(email)
    
    cy.get('[data-qa="login-password"]').type(password)
    
    cy.get('[data-qa="login-button"]').click()
    
    cy.visit('/view_cart')
    
    cy.contains('Proceed To Checkout').click()
    
    cy.get('.checkout-information .address').should('contain', 'Danish')
    
    cy.get('.checkout-information .address').should('contain', 'Delhi')
  })
  
  
  
  
  it('Test Case 24: Download Invoice after purchase order', () => {
    cy.get('a[href="/login"]').click()
    
    cy.get('[data-qa="login-email"]').type(email)
    
    cy.get('[data-qa="login-password"]').type(password)
    
    cy.get('[data-qa="login-button"]').click()
    
    cy.visit('/view_cart')
    
    cy.contains('Proceed To Checkout').click()
    
    cy.get('textarea[name="message"]').type('Order for invoice download test')
    
    cy.contains('Place Order').click()
    
    cy.get('[name="name_on_card"]').type('Danish QA')
    
    cy.get('[name="card_number"]').type('4111111111111111')
    
    cy.get('[name="cvc"]').type('123')
    
    cy.get('[name="expiry_month"]').type('12')
    
    cy.get('[name="expiry_year"]').type('2028')
    
    cy.get('#submit').click()
    
    cy.contains('Download Invoice').click()
  })
  
  
  
  
  
  it('Test Case 25: Verify Scroll Up using "Arrow" button and Scroll Down functionality', () => {
    cy.scrollTo('bottom')
    
    cy.get('#scrollUp').click()
    
    cy.get('body').should('contain.text', 'Full-Fledged practice website for Automation Engineers')
  })
  
  
  
  })
  