import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

vi.mock("./utils/todoStorage.ts", () => ({
	loadTodos: vi.fn(() => []),
	saveTodos: vi.fn(),
}));

describe("App component", () => {
	const typeTodoAndAdd = (text: string) => {
		fireEvent.change(screen.getByPlaceholderText("Add todo"), {
			target: { value: text },
		});
		fireEvent.click(screen.getByText("Add"));
	};

	beforeEach(() => {
		render(<App />);
	});

	it("renders heading and input", () => {
		expect(screen.getByText("My Todos")).toBeInTheDocument();
		expect(screen.getByPlaceholderText("Add todo")).toBeInTheDocument();
	});

	it("adds a todo", () => {
		typeTodoAndAdd("Buy Eggs");
		expect(screen.getByText("Buy Eggs")).toBeInTheDocument();
	});

	it("toggles a todo", () => {
		typeTodoAndAdd("Go Gym");
		const checkbox = screen.getByRole("checkbox");
		expect(checkbox).not.toBeChecked();
		fireEvent.click(checkbox);
		expect(checkbox).toBeChecked();
	});

	it("deletes a todo", () => {
		typeTodoAndAdd("Delete me");
		const deleteButton = screen.getByRole("button", { name: /❌/i });
		fireEvent.click(deleteButton);
		expect(screen.queryByText("Delete me")).not.toBeInTheDocument();
	});
});
