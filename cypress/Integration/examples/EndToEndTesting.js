/// <reference types="cypress" />

describe('Testing through testCases on AutomationExercise.com', () => {

  var firstName = 'Danish'
  var lastName = 'Masood'
  var password = 'SomePassword123'
  var company = 'Danz Test.corporation'
  var address1 = '03, My House , My Soc.'
  var address2 = 'My district.'
  var country = 'India'
  var state = 'Maharashtra'
  var city = 'Mumbai'
  var zipcode = '400097'
  var mobileNumber = '7045543311'
  var birthDay = '21'
  var birthMonth = 'January' 
  var birthYear = '2002'

  beforeEach(() => {
    cy.visit('https://automationexercise.com')
  })
    
  it('Test Case 1: Register a New User and Save to Fixture', () => {
    var timestamp = Date.now()
    var username = `Danish${timestamp}`
    var email = `${timestamp}@gmail.com`

    cy.writeFile('cypress/fixtures/userData.json', {
      username,
      email,
      password
    })

    cy.get('a[href="/login"]').click()
    cy.get('[data-qa="signup-name"]').type(username)
    cy.get('[data-qa="signup-email"]').type(email)
    cy.get('[data-qa="signup-button"]').click()

    cy.contains('Enter Account Information').should('be.visible')
    cy.get('#id_gender1').check()
    cy.get('#password').type(password)
    cy.get('#days').select(birthDay)
    cy.get('#months').select(birthMonth)

    cy.get('#years').select(birthYear)
    cy.get('#first_name').type(firstName)
    cy.get('#last_name').type(lastName)
    cy.get('#company').type(company)
    cy.get('#address1').type(address1)
    cy.get('#address2').type(address2)
    cy.get('#country').select(country)
    
    cy.get('#state').type(state)
    cy.get('#city').type(city)
    cy.get('#zipcode').type(zipcode)
    cy.get('#mobile_number').type(mobileNumber)
    cy.get('[data-qa="create-account"]').click()

    cy.contains('Account Created!').should('be.visible')
    cy.get('[data-qa="continue-button"]').click()
    cy.contains(`Logged in as ${username}`).should('be.visible')
    cy.contains('Logout').click() // So the login test starts fresh
  })

  it('Test Case 2: Login Using Data From Fixture', () => {
    cy.readFile('cypress/fixtures/userData.json').then(({ username, email, password }) => {
      cy.get('a[href="/login"]').click()
      cy.get('[data-qa="login-email"]').type(email)
      cy.get('[data-qa="login-password"]').type(password)
      cy.get('[data-qa="login-button"]').click()
      cy.contains(`Logged in as ${username}`).should('be.visible')

      // Clean up by deleting user.......
      cy.contains('Delete Account').click().wait(2000)
      cy.contains('Account Deleted!').should('be.visible')
      cy.get('[data-qa="continue-button"]').click()
    })
  })

  it('Test Case 3: Login User with incorrect email and password', () => {
  
    cy.get('body').should('contain.text', 'Automation')
    cy.get('a[href="/login"]').click()
    cy.contains('Login to your account').should('be.visible')
  
    cy.get('[data-qa="login-email"]').type('galatuser@gmail.com')
    cy.get('[data-qa="login-password"]').type('glalatpassword')
    cy.get('[data-qa="login-button"]').click()
  
    cy.wait(6000)
    cy.contains('Your email or password is incorrect!').should('be.visible')
  })
  
  it('Test Case 4: Logout User', () => {
    var timestamp = Date.now()
    var user = {
      username: 'DanishMasoodShaikh',
      email: `danish${timestamp}@example.com`,
      password: 'SomePassword123'
    }
  
    // Save to fixture for reuse (optional)
    cy.writeFile('cypress/fixtures/user.json', user)
  
    // Register
    cy.visit('https://automationexercise.com')
    cy.get('a[href="/login"]').click()
    cy.get('[data-qa="signup-name"]').type(user.username)
    cy.get('[data-qa="signup-email"]').type(user.email)
    cy.get('[data-qa="signup-button"]').click()
  
    cy.contains('Enter Account Information').should('be.visible')
    cy.get('#id_gender1').check()
    cy.get('#password').type(user.password)
    cy.get('#first_name').type(firstName)
    cy.get('#last_name').type(lastName)
    cy.get('#address1').type(address1)
    
    cy.get('#country').select(country)
    cy.get('#state').type(state)
    cy.get('#city').type(city)
    cy.get('#zipcode').type(zipcode)
    cy.get('#mobile_number').type(mobileNumber)
    cy.get('[data-qa="create-account"]').click()
  
    cy.contains('Account Created!').should('be.visible')
    cy.get('[data-qa="continue-button"]').click()    
  
    // Logout flow
    cy.contains(`Logged in as ${user.username}`).should('be.visible')
    cy.contains('Logout').click()
  
    // Assertion after logout
    cy.url().should('include', '/login')
    cy.contains('Login to your account').should('be.visible')
  })

  it('Test Case 5: Register User with existing email', () => {
    cy.fixture('user').then((user) => {
      cy.get('body').should('contain.text', 'Automation')
      cy.get('a[href="/login"]').click()
      cy.contains('New User Signup!').should('be.visible')
      cy.get('[data-qa="signup-name"]').type(user.username)
      cy.get('[data-qa="signup-email"]').type(user.email)
      cy.get('[data-qa="signup-button"]').click()
      cy.contains('Email Address already exist!').should('be.visible')
    })
  })
})

//==================================================================================

describe('Testing in one account with Indian user', () => {
  var user = {
    username: 'RaviKumar',
    firstName: 'Ravi',
    lastName: 'Kumar',
    password: 'SomePassword123',
    email: 'ravikumar@example.com'
  }

  beforeEach(()=>{
    cy.visit('https://automationexercise.com')

  })

  it('Test Case 6: Contact Us Form', () => {
    
    cy.get('a[href="/login"]').click()
    cy.contains('Login to your account').should('be.visible')
    cy.get('[data-qa="login-email"]').type(user.email)
    cy.get('[data-qa="login-password"]').type(user.password)
    cy.get('[data-qa="login-button"]').click().wait(3000)

    cy.contains(`Logged in as ${user.username}`).should('be.visible')

    // Go to Contact Us form
    cy.get('a[href="/contact_us"]').click().wait(3000)
    cy.get('div.contact-form > .title').contains('Get In Touch').should('be.visible')

    cy.get('[data-qa="name"]').type(user.firstName)
    cy.get('[data-qa="email"]').type(user.email)
    cy.get('[data-qa="subject"]').type('Test Contact Form')
    cy.get('[data-qa="message"]').type('This is a test message.')

    // Upload file
    var filePath = 'testFile.txt'
    cy.get('input[name="upload_file"]').attachFile(filePath)

    cy.get('[data-qa="submit-button"]').click().wait(6000)

    cy.contains('Success! Your details have been submitted successfully.').should('be.visible')
    cy.contains('Home').click()
    cy.url().should('eq', 'https://automationexercise.com/')
  })

  it('Test Case 7: Verify Test Cases Page', () => {
    
    cy.get('.shop-menu > .nav > :nth-child(5)').click()
    cy.url().should('include', '/test_cases')
    cy.get('.title.text-center').should('have.text', 'Test Cases')
  
    cy.get('span').should('have.text', 'Below is the list of test Cases for you to practice the Automation. Click on the scenario for detailed Test Steps:')
  
    // Expand Test Case 1 wali dropdown

    cy.get(':nth-child(2) > .panel > .panel-heading > .panel-title > a > u')
      .contains('Test Case 1: Register User')
      .click()
  
    // storing all the list items in an array

    const TestCasesListItems = [

      '1. Launch browser',
      "2. Navigate to url 'http://automationexercise.com'",
      '3. Verify that home page is visible successfully',
      "4. Click on 'Signup / Login' button",
      "5. Verify 'New User Signup!' is visible",
      '6. Enter name and email address',
      "7. Click 'Signup' button",
      "8. Verify that 'ENTER ACCOUNT INFORMATION' is visible",
      '9. Fill details: Title, Name, Email, Password, Date of birth',
      "10. Select checkbox 'Sign up for our newsletter!'",
      "11. Select checkbox 'Receive special offers from our partners!'",
      '12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number',
      "13. Click 'Create Account button'",
      "14. Verify that 'ACCOUNT CREATED!' is visible",
      "15. Click 'Continue' button",
      "16. Verify that 'Logged in as username' is visible",
      "17. Click 'Delete Account' button",
      "18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button"
    ]
  
    // Verifying all 18 list items exist and contain the texts

    cy.get('#collapse1 > .list-group > li').should('have.length', TestCasesListItems.length)

    TestCasesListItems.forEach((TestCasesListItems, index) => {
  
      cy.get(`#collapse1 > .list-group > :nth-child(${index + 1})`).should('contain.text', TestCasesListItems)
    })
  })
})


