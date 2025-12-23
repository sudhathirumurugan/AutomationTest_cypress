// Amazon account Creation

//step 1: Enter email
cy.get('input[type="email"]', { timeout: 10000 })
    .should('be.visible')
    .type(Cypress.env('amazon_email'))      // refer cypress.env.json file (secured)

cy.log('Email:', Cypress.env('amazon_email'))

//step 2: click continue
cy.get('#continue').click()

// step 3: To create an account 
cy.get('input[type="submit"]').click()  // proceed to create an account button

//step 4: customer name
cy.get('input[name="customerName"]', { timeout: 10000 })
    .should('be.visible')
    .type('sudha')

//step 5: password
cy.get('input[type="password"]', { timeout: 10000 }).eq(0)        // password eq(0)
    .should('be.visible')
    .type(Cypress.env('amazon_password'))

//step 6: Re-enter password
cy.get('input[type="password"]', { timeout: 10000 }).eq(1)        // re-enter password eq(1)
    .should('be.visible')
    .type(Cypress.env('amazon_password'))

//step 7: submit (to verify)
cy.get('input[type="submit"]').click()

// after submitting the form to solve the human puzzle manually.
// its not to be tested...

