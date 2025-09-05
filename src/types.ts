export type TaskStatus = 'To Do' | 'In Progress' | 'Done'

export type Task = {
	id: string
	title: string
	description: string
	assignee: string
	status: TaskStatus
}


