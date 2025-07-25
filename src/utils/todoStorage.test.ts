import { beforeEach, describe, expect, it, vi } from "vitest";
import { loadTodos, saveTodos, type Todo } from "./todoStorage";

describe("todoStorage", () => {
	beforeEach(() => {
		localStorage.clear();
		vi.clearAllMocks();
	});

	it("should return empty array if no todos in storage", () => {
		expect(loadTodos()).toEqual([]);
	});

	it("should save and load todos correctly", () => {
		const sampleTodos: Todo[] = [{ id: "1", text: "test", done: false }];
		saveTodos(sampleTodos);
		expect(loadTodos()).toEqual(sampleTodos);
	});
});
