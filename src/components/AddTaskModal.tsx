import { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import type { Task, TaskStatus } from '../types'
import { nanoid } from 'nanoid'

type AddTaskModalProps = {
	show: boolean
	onClose: () => void
	onAdd: (task: Task) => void
}

export default function AddTaskModal({ show, onClose, onAdd }: AddTaskModalProps) {
	const [title, setTitle] = useState('')
	const [description, setDescription] = useState('')
	const [assignee, setAssignee] = useState('')
	const [status, setStatus] = useState<TaskStatus>('To Do')

	function handleSubmit() {
		if (!title.trim()) return
		onAdd({ id: nanoid(), title: title.trim(), description, assignee, status })
		setTitle('')
		setDescription('')
		setAssignee('')
		setStatus('To Do')
		onClose()
	}

	return (
		<Modal show={show} onHide={onClose} centered>
			<Modal.Header closeButton>
				<Modal.Title>Yeni Görev Ekle</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<Form>
					<Form.Group className="mb-3">
						<Form.Label>Başlık</Form.Label>
						<Form.Control value={title} onChange={(e) => setTitle(e.target.value)} />
					</Form.Group>
					<Form.Group className="mb-3">
						<Form.Label>Açıklama</Form.Label>
						<Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
					</Form.Group>
					<Form.Group className="mb-3">
						<Form.Label>Atanan Kişi</Form.Label>
						<Form.Control value={assignee} onChange={(e) => setAssignee(e.target.value)} />
					</Form.Group>
					<Form.Group>
						<Form.Label>Durum</Form.Label>
						<Form.Select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}>
							<option>To Do</option>
							<option>In Progress</option>
							<option>Done</option>
						</Form.Select>
					</Form.Group>
				</Form>
			</Modal.Body>
			<Modal.Footer>
				<Button variant="secondary" onClick={onClose}>Kapat</Button>
				<Button onClick={handleSubmit}>Ekle</Button>
			</Modal.Footer>
		</Modal>
	)
}


