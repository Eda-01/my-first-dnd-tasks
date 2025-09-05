import { Col } from 'react-bootstrap'
import { Droppable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'
import type { Task } from '../types'

type TaskColumnProps = {
	status: 'To Do' | 'In Progress' | 'Done'
	tasks: Task[]
}

export default function TaskColumn({ status, tasks }: TaskColumnProps) {
	return (
		<Col>
			<h4 className="text-center">{status}</h4>
			<Droppable droppableId={status}>
				{(provided) => (
					<div ref={provided.innerRef} {...provided.droppableProps}>
						{tasks.map((task, index) => (
							<TaskCard key={task.id} task={task} index={index} />
						))}
						{provided.placeholder}
					</div>
				)}
			</Droppable>
		</Col>
	)
}


