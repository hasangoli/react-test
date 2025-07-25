export type Todo = {
	id: string;
	text: string;
	done: boolean;
};

const STORAGE_KEY = "todos";

export const loadTodos = (): Todo[] => {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
};

export const saveTodos = (todos: Todo[]) => {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};
