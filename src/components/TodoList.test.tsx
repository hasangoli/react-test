import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Todo } from "../utils/todoStorage";
import { TodoList } from "./TodoList";

describe("TodoList component", () => {
	const sampleTodos: Todo[] = [
		{ id: "1", text: "Buy Milk", done: false },
		{ id: "2", text: "Walk Dog", done: true },
	];

	let onToggle: ReturnType<typeof vi.fn>;
	let onDelete: ReturnType<typeof vi.fn>;

	const renderTodoList = () => {
		render(
			<TodoList todos={sampleTodos} onToggle={onToggle} onDelete={onDelete} />
		);
	};

	beforeEach(() => {
		onToggle = vi.fn();
		onDelete = vi.fn();
		renderTodoList();
	});

	it("renders all todos", () => {
		expect(screen.getByText("Buy Milk")).toBeInTheDocument();
		expect(screen.getByText("Walk Dog")).toBeInTheDocument();
		expect(screen.getAllByRole("checkbox")).toHaveLength(2);
	});

	it("calls onToggle when a checkbox is clicked", () => {
		fireEvent.click(screen.getAllByRole("checkbox")[0]);
		expect(onToggle).toHaveBeenCalledWith("1");
	});

	it("calls onDelete when a delete button is clicked", () => {
		fireEvent.click(screen.getAllByRole("button")[1]);
		expect(onDelete).toHaveBeenCalledWith("2");
	});
});
