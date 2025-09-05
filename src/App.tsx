import { useMemo, useState } from 'react'
import { Container, Row, Button } from 'react-bootstrap'
import { DragDropContext, type DropResult } from '@hello-pangea/dnd'
import TaskColumn from './components/TaskColumn'
import AddTaskModal from './components/AddTaskModal'
import type { Task, TaskStatus } from './types'
import { initialTasks } from './data'

function App() {
	const [tasks, setTasks] = useState<Task[]>(initialTasks)
	const [showAdd, setShowAdd] = useState(false)

	const tasksByStatus = useMemo(() => ({
		'To Do': tasks.filter(t => t.status === 'To Do'),
		'In Progress': tasks.filter(t => t.status === 'In Progress'),
		'Done': tasks.filter(t => t.status === 'Done'),
	}), [tasks])

	function handleAdd(task: Task) {
		setTasks(prev => [...prev, task])
	}

	function onDragEnd(result: DropResult) {
		const { destination, draggableId } = result
		if (!destination) return
		const destinationStatus = destination.droppableId as TaskStatus

		setTasks(prev => {
			const moving = prev.find(t => t.id === draggableId)
			if (!moving) return prev
			const withoutMoving = prev.filter(t => t.id !== draggableId)
			const updatedMoving: Task = { ...moving, status: destinationStatus }
			const before = withoutMoving.filter(t => t.status !== destinationStatus)
			const destinationList = withoutMoving.filter(t => t.status === destinationStatus)
			destinationList.splice(destination.index, 0, updatedMoving)
			return [...before, ...destinationList]
		})
	}

	return (
		<Container className="py-4">
			<h2 className="text-center mb-4">Task Management</h2>
			<div className="d-flex justify-content-end mb-3">
				<Button onClick={() => setShowAdd(true)}>Yeni Görev Ekle</Button>
			</div>
			<DragDropContext onDragEnd={onDragEnd}>
				<Row xs={1} md={3} className="g-4">
					<TaskColumn status="To Do" tasks={tasksByStatus['To Do']} />
					<TaskColumn status="In Progress" tasks={tasksByStatus['In Progress']} />
					<TaskColumn status="Done" tasks={tasksByStatus['Done']} />
				</Row>
			</DragDropContext>
			<AddTaskModal show={showAdd} onClose={() => setShowAdd(false)} onAdd={handleAdd} />
		</Container>
	)
}

export default App
