describe('Login Page Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('should load the login page with all elements', () => {
    cy.get('h2').should('contain', 'Login');
    cy.get('#username').should('be.visible');
    cy.get('#password').should('be.visible');
    cy.get('#role').should('be.visible');
    cy.get('#featuresList').should('be.visible');
    cy.get('#plansList').should('be.visible');
  });

  it('should successfully login with valid credentials', () => {
    cy.get('#username').type('testuser');
    cy.get('#password').type('password123');
    cy.get('#role').select('Admin');
    cy.get('input[value="Analytics"]').check();
    cy.get('input[value="Premium"]').check();
    cy.get('button[type="submit"]').click();

    cy.get('#message').should('contain', 'Login successful');
    cy.get('#message').should('have.css', 'color', 'rgb(0, 128, 0)');
  });

  it('should fail login with missing credentials', () => {
    cy.get('button[type="submit"]').click();
    cy.get('#username').then(($el) => {
      expect($el[0].checkValidity()).to.be.false;
    });
  });
});
