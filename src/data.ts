import type { Task } from './types'

export const initialTasks: Task[] = [
	{
		id: '1',
		title: 'Buy some more "Flare"',
		description: 'Apparently, 13 is not the minimum number of flare.',
		assignee: 'Dakota Calhoun',
		status: 'Done',
	},
	{
		id: '2',
		title: 'Catch Up Work - Saturday',
		description: 'Gonna need you to come into work on Saturday',
		assignee: 'Hayes Aguirre',
		status: 'In Progress',
	},
	{
		id: '3',
		title: 'Move desk into storage room B',
		description: "See if you can take care of some of the rat problem while you're down here.",
		assignee: 'Gary Crane',
		status: 'In Progress',
	},
	{
		id: '4',
		title: 'Express Myself',
		description: 'Set the building on fire.',
		assignee: 'Lyla Harper',
		status: 'To Do',
	},
	{
		id: '5',
		title: 'Catch Up Work - Sunday',
		description: 'Gonna need you to come into work on Sunday too.',
		assignee: 'Ariah Koch',
		status: 'To Do',
	},
]


