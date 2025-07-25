describe("Todo App", () => {
	it("should add a todo and mark it done", () => {
		cy.visit("/");

		cy.get('input[placeholder="Add todo"]').type("Test todo");
		cy.contains("Add").click();

		cy.contains("Test todo").should("exist");

		cy.contains("Test todo").click();

		cy.contains("Test todo")
			.should("have.css", "text-decoration")
			.and("include", "line-through");
	});
});
