import { Card } from 'react-bootstrap'
import { Draggable } from '@hello-pangea/dnd'
import type { Task } from '../types'

type TaskCardProps = {
	task: Task
	index: number
}

export default function TaskCard({ task, index }: TaskCardProps) {
	return (
		<Draggable draggableId={task.id} index={index}>
			{(provided) => (
				<div
					ref={provided.innerRef}
					{...provided.draggableProps}
					{...provided.dragHandleProps}
					className="mb-3"
				>
					<Card>
						<Card.Body>
							<Card.Title>{task.title}</Card.Title>
							<Card.Text>{task.description}</Card.Text>
							<Card.Subtitle className="text-muted">Atanan: {task.assignee}</Card.Subtitle>
						</Card.Body>
					</Card>
				</div>
			)}
		</Draggable>
	)
}


