import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TodoItem } from "./TodoItem";

describe("TodoItem component", () => {
	const todo = { id: "1", text: "Test Task", done: false };
	let onToggle: ReturnType<typeof vi.fn>;
	let onDelete: ReturnType<typeof vi.fn>;

	const renderTotoItem = () => {
		render(<TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} />);
	};

	beforeEach(() => {
		onToggle = vi.fn();
		onDelete = vi.fn();
		renderTotoItem();
	});

	it("should render toto text and checkbox correctly", () => {
		expect(screen.getByText("Test Task")).toBeInTheDocument();
		expect(screen.getByRole("checkbox")).not.toBeChecked();
	});

	it("should call onToggle when checkbox is clicked", () => {
		fireEvent.click(screen.getByRole("checkbox"));

		expect(onToggle).toHaveBeenCalledWith("1");
		expect(onToggle).toHaveBeenCalledTimes(1);
	});

	it("should call onDelete when delete button is clicked", () => {
		fireEvent.click(screen.getByRole("button"));

		expect(onDelete).toHaveBeenCalledWith("1");
		expect(onDelete).toHaveBeenCalledTimes(1);
	});
});
