describe('InputField Component', () => {

    it('should render the email input and accept a valid email', () => {

        cy.visit('/InputField');
        cy.get('input[type="email"]').type('jojo@gmail.com');
        cy.get('span.text-red-500').should('not.exist');
    });
});