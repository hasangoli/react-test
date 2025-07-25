import { useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import { TodoList } from "./components/TodoList";
import { loadTodos, saveTodos, type Todo } from "./utils/todoStorage";

const App = () => {
	const [todos, setTodos] = useState<Todo[]>([]);
	const [text, setText] = useState<string>("");

	useEffect(() => setTodos(loadTodos()), []);
	useEffect(() => saveTodos(todos), [todos]);

	const addTodo = () => {
		if (!text.trim()) return;

		const newTodo: Todo = { id: uuid(), text, done: false };
		setTodos(prev => [...prev, newTodo]);
		setText("");
	};

	const toggleTodo = (id: Todo["id"]) => {
		setTodos(prev =>
			prev.map(todo =>
				todo?.id === id ? { ...todo, done: !todo?.done } : todo
			)
		);
	};

	const deleteTodo = (id: Todo["id"]) => {
		setTodos(prev => prev.filter(todo => todo?.id !== id));
	};

	return (
		<div>
			<h1>My Todos</h1>
			<input
				value={text}
				onChange={e => setText(e.target.value)}
				placeholder="Add todo"
			/>
			<button onClick={addTodo}>Add</button>
			<TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
		</div>
	);
};

export default App;
