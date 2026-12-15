describe("Billing history", () => {
  it("shows paid invoices and opens an invoice", () => {
    cy.intercept("GET", "**/api/invoices", { fixture: "invoices.json" }).as("invoices");
    cy.visit("fixtures/billing.html");
    cy.wait("@invoices").its("response.statusCode").should("eq", 200);

    cy.contains("h1", "Billing history").should("be.visible");
    cy.get('[data-cy="invoice-list"]').find("tbody tr").should("have.length", 2);
    cy.visualScreenshot("billing/paid-invoices", { capture: "viewport" });

    cy.contains("button", "View INV-1042").click();
    cy.get('[data-cy="invoice-detail"]').within(() => {
      cy.contains("h2", "Invoice INV-1042").should("be.visible");
      cy.contains("$24.00").should("be.visible");
    });
    cy.get('[data-cy="invoice-detail"]').visualScreenshot("billing/invoice-details");
  });

  it("shows the empty state on a phone", () => {
    cy.viewport(390, 720);
    cy.intercept("GET", "**/api/invoices", { body: [] }).as("invoices");
    cy.visit("fixtures/billing.html");
    cy.wait("@invoices").its("response.statusCode").should("eq", 200);

    cy.contains("No invoices yet").should("be.visible");
    cy.get('[data-cy="invoice-list"]').should("not.exist");
    cy.visualScreenshot("billing/no-invoices-mobile", { capture: "viewport" });
  });
});
