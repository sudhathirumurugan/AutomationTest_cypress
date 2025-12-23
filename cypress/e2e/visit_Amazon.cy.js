// <reference types="cypress" />

describe('Visit Amazon Website', () => {

    beforeEach('open application', () => {
        // Visit Amazon website
        cy.visit('https://www.amazon.com/')
        cy.viewport(1280, 720)

        // Verify the URL contains amazon.com
        cy.url().should('include', 'amazon.com')

        // Check if the Amazon logo is visible (to confirm page loaded)
        cy.get('#nav-logo-sprites', { timeout: 2000 }).should('be.visible')

        //Log a success message
        cy.log('Amazon Home page loaded successfully')
    })

    it('search for a product and place order', () => {

        // Step 1: Verify that the search bar is visible
        cy.get('input[name="field-keywords"]', { timeout: 20000 }).should('be.visible')

        // Step 2: Type the product name in the search bar
        cy.get('#twotabsearchtextbox').type('womens winter jackets')

        // Step 3: Click the search button (or press Enter)
        cy.get('#nav-search-submit-button').click()

        // Step 4: Wait for search results to load
        cy.get('[data-component-type="s-search-result"]', { timeout: 20000 })
            .should('have.length.greaterThan', 0)

        // Step 5: Scroll through results (simulate browsing)
        cy.scrollTo('bottom', { duration: 2000 })
        cy.wait(2000)

        // Step 6: Click the first product to open product details page
        cy.get('[data-component-type="s-search-result"]')
            .not('[data-component-type="sp-sponsored-result"]')  // skip sponsored
            .find('a.a-link-normal.s-no-outline')
            .first()
            .invoke('removeAttr', 'target')
            .click()

        // Step 7: Verify product details page loaded
        cy.get('#productTitle', { timeout: 20000 }).should('be.visible')

        cy.log('Product loaded successfully')

        // Step 8: Check price
        cy.get('.a-price .a-offscreen').first().should('exist')

        // Step 9: Check ratings
        cy.get('#averageCustomerReviews').should('exist')

        // Step 10: Check product description or About this item
        cy.get('.a-section .product-facts-title').should('exist')

        cy.log('Product details verified successfully')

        // product add to the cart and verify

        // Step 1: Check that the Add to Cart button exists and click it
        cy.get('#add-to-cart-button', { timeout: 10000 })
            .should('exist')
            .click()

        cy.log('clicked Add to cart button...')

        // Step 2: Wait for cart confirmation popup or redirect
        cy.wait(3000)

        // Step 3: Go to cart
        cy.get('#nav-cart', { timeout: 20000 }).click()

        // Step 4: Verify cart page loaded
        cy.url().should('include', 'cart')

        // Step 5: Verify at least one product in the cart
        cy.get('.sc-list-item', { timeout: 10000 })     // parent class
            .first()
            .find('.sc-list-item-content')      //child class
            .should('exist')
            .and('have.length.greaterThan', 0)

        cy.log('Product is verified in the cart')

        // Step 6: Verify product title and price (re-check)
        cy.get('.sc-list-item-content').first().within(() => {
            cy.get('.a-truncate-full, .a-size-small')   // product title selector
                .should('exist')

            cy.get('.a-price').should('exist')      // product price selector
        })

        cy.log('Verified product title and price')

        // Step 4: (Optional) Change quantity of first product
        cy.get('button[data-a-selector="increment"]', { timeout: 10000 })
            .first()
            .should('be.visible')
            .click({ force: true })

        cy.log('clicked + button to increase the quantity')

        // Step 5: Verify that quantity increased
        cy.wait(2000)

        cy.get('[data-a-selector="value"]', { timeout: 10000 })
            .first()
            .invoke('text')
            .then((text) => {
                cy.log('Updated quantity is:', text.trim())
                expect(parseInt(text.trim())).to.be.greaterThan(1)
            })

        cy.log('Changed product quantity to 2')

        // Step 6: (Optional) Remove an item
        //cy.contains('Delete').first().click()

        // Step 7: Decrement the quantity
        cy.get('button[data-a-selector="decrement"]', { timeout: 10000 }).first()
            .should('be.visible').click({ force: true })

        cy.wait(2000)

        // Step 8: Click "Proceed to Checkout" ( if already have an amazon account )
        // cy.contains('Proceed to checkout', { matchCase: false })
        //     .should('be.visible')
        //     .click({ force: true })

        cy.log('Navigated to checkout page (signin page)')

  
        // Sign In  (for Register refer register.cy.js)

        // Step 1: Click on the Sign In button/link
        cy.get('#nav-link-accountList', { timeout: 10000 })
            .should('be.visible')
            .click()

        // Step 2: Enter email or phone
        // cy.get('input[type="email"]', { timeout: 10000 })
        //     .should('be.visible')
        //     .type('your_test_email@gmail.com')

        // Step 2: Enter email or phone
        cy.get('input[type="email"]', { timeout: 10000 })
            .should('be.visible')
            .type(Cypress.env('amazon_email'))      // refer cypress.env.json file (secured)

        cy.log('Email:', Cypress.env('amazon_email'))

        // Step 3: click continue button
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

    // // Step 4: Enter password
    //     cy.get('input[type="password"]', { timeout: 10000 })
    //         .should('be.visible')
    //         .type(Cypress.env('amazon_password'))

    //     // Step 5: Click Sign In
    //     cy.get('#signInSubmit')
    //         .should('be.visible')
    //         .click()

    //     // Step 6: Verify login success (Amazon home or account name visible)
    //     cy.get('#nav-link-accountList-nav-line-1', { timeout: 10000 })
    //         .should('contain.text', 'Hello, sudha')  // or your username

    })

})
