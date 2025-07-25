import type { Todo } from "../utils/todoStorage";
import { TodoItem } from "./TodoItem";

type Props = {
	todos: Todo[];
	onToggle: (id: Todo["id"]) => void;
	onDelete: (id: Todo["id"]) => void;
};

export const TodoList = ({ todos, onToggle, onDelete }: Props) => {
	return (
		<ul>
			{todos?.map(todo => (
				<TodoItem
					key={todo?.id}
					todo={todo}
					onToggle={onToggle}
					onDelete={onDelete}
				/>
			))}
		</ul>
	);
};
