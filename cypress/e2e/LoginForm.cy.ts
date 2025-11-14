describe('LoginForm', () => {
    it.only('should display validation errors for invalid inputs', () => {
        cy.visit('http://localhost:5173/');


        // cy.get('form').submit();
        cy.get("[data-test='email-input']").type('royce');
        cy.get("[data-test='password-input']").type('123456@-123');
        // cy.contains('Email is required.').should('be.visible');
        // cy.contains('Password is required.').should('be.visible');


        // cy.get('input#email').type('invalid-email');
        // cy.get('form').submit();
        // cy.contains('Please enter a valid email address.').should('be.visible');
        //
        //
        // cy.get('input#password').type('short');
        // cy.get('form').submit();
        // cy.contains('Password must be at least 6 characters long.').should('be.visible');
        // cy.contains('Password must contain at least one special character.').should('be.visible');
    });

    it('should redirect to success page on valid inputs', () => {
        cy.get('input#email').clear().type('test@example.com');
        cy.get('input#password').clear().type('Valid@123');
        cy.get('form').submit();
        cy.url().should('include', '/SuccessPage');
    });
});