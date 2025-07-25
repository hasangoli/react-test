import type { Todo } from "../utils/todoStorage";

type Props = {
	todo: Todo;
	onToggle: (id: Todo["id"]) => void;
	onDelete: (id: Todo["id"]) => void;
};

export const TodoItem = ({ todo, onToggle, onDelete }: Props) => {
	return (
		<li>
			<label style={{ textDecoration: todo?.done ? "line-through" : "none" }}>
				<input
					type="checkbox"
					checked={todo?.done}
					onChange={() => onToggle(todo?.id)}
				/>
				{todo?.text}
			</label>
			<button onClick={() => onDelete(todo?.id)}>❌</button>
		</li>
	);
};
