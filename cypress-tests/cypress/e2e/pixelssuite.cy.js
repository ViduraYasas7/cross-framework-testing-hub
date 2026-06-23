// ============================================================
// IT4100 – SQA Assignment 2026
// Automated Tests: Cypress
// Member 2 | Tool: Cypress
// System Under Test: https://www.pixelssuite.com/
// ============================================================

const URL = 'https://www.pixelssuite.com/';

// ── TC-C01: Homepage loads correctly ────────────────────────
describe('TC-C01: Homepage', () => {
  it('Homepage loads and title is correct', () => {
    cy.visit(URL);
    cy.title().should('include', 'PixelsSuite');
    cy.screenshot('TC-C01-homepage');
  });
});

// ── TC-C02: Navigation menus are visible ────────────────────
describe('TC-C02: Navigation', () => {
  it('All main menu items are visible', () => {
    cy.visit(URL);
    cy.contains('Document Converter').should('be.visible');
    cy.contains('Editor').should('be.visible');
    cy.contains('Resize').should('be.visible');
    cy.contains('Crop').should('be.visible');
    cy.contains('Compress').should('be.visible');
    cy.contains('Image Converter').should('be.visible');
    cy.contains('More').should('be.visible');
    cy.screenshot('TC-C02-navigation');
  });
});

// ── TC-C03: Document Converter dropdown ─────────────────────
describe('TC-C03: Document Converter', () => {
  it('Document Converter dropdown opens with sub-options', () => {
    cy.visit(URL);
    cy.contains('Document Converter').click();
    cy.wait(1000);
    cy.screenshot('TC-C03-doc-converter-dropdown');
    cy.contains('Image').should('be.visible');
  });
});

// ── TC-C04: Resize dropdown ──────────────────────────────────
describe('TC-C04: Resize', () => {
  it('Resize menu dropdown opens correctly', () => {
    cy.visit(URL);
    cy.contains('Resize').first().click();
    cy.wait(1000);
    cy.screenshot('TC-C04-resize-dropdown');
  });
});

// ── TC-C05: Compress page loads ─────────────────────────────
describe('TC-C05: Compress', () => {
  it('Compress Image page loads successfully', () => {
    cy.visit(URL);
    cy.contains('Compress').first().click();
    cy.wait(800);
    cy.contains('Compress Image').first().click();
    cy.wait(2000);
    cy.screenshot('TC-C05-compress-page');
    cy.url().should('include', 'compress');
  });
});

// ── TC-C06: Image Converter page loads ──────────────────────
describe('TC-C06: Image Converter', () => {
  it('Image Converter To PNG page loads successfully', () => {
    cy.visit(URL);
    cy.contains('Image Converter').first().click();
    cy.wait(1000);
    cy.contains('To PNG').first().click();
    cy.wait(2000);
    cy.screenshot('TC-C06-image-converter-png');
  });
});

// ── TC-C07: Crop page loads ──────────────────────────────────
describe('TC-C07: Crop', () => {
  it('Crop PNG page loads successfully', () => {
    cy.visit(URL);
    cy.contains('Crop').first().click();
    cy.wait(1000);
    cy.contains('Crop PNG').first().click();
    cy.wait(2000);
    cy.screenshot('TC-C07-crop-png');
  });
});

// ── TC-C08: More menu tools visible ─────────────────────────
describe('TC-C08: More Menu', () => {
  it('More menu shows all extra tools', () => {
    cy.visit(URL);
    cy.contains('More').first().click();
    cy.wait(1000);
   cy.contains('Meme Generator').scrollIntoView().should('be.visible');
    cy.contains('Color Picker').scrollIntoView().should('be.visible');
    cy.contains('Rotate Image').scrollIntoView().should('be.visible');
    cy.screenshot('TC-C08-more-menu');
  });
});

// ── TC-C09: Meme Generator page loads ───────────────────────
describe('TC-C09: Meme Generator', () => {
  it('Meme Generator page loads successfully', () => {
    cy.visit(URL);
    cy.contains('More').first().click();
    cy.wait(1000);
    cy.contains('Meme Generator').first().click();
    cy.wait(2000);
    cy.screenshot('TC-C09-meme-generator');
  });
});

// ── TC-C10: Mobile responsive ───────────────────────────────
describe('TC-C10: Mobile Responsive', () => {
  it('Homepage is responsive on mobile screen size', () => {
    cy.viewport(375, 812);
    cy.visit(URL);
    cy.wait(1500);
    cy.screenshot('TC-C10-mobile-responsive');
    cy.get('body').should('be.visible');
  });
});