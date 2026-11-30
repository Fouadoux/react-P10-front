import type { TaskStatus } from '@/types'

/**
 * Progress of a project: how many of its tasks are done (percent is rounded, 0 when there is no task).
 * Cancelled tasks count in the total but are not done.
 *
 * @param tasks the tasks of the project (only their status is read)
 * @returns     the number of done tasks, the number of tasks, and the rounded percentage of done tasks
 *
 * @example
 * getProjectProgress([{ status: 'DONE' }, { status: 'TODO' }, { status: 'IN_PROGRESS' }]) // { done: 1, total: 3, percent: 33 }
 * getProjectProgress([])                                                                // { done: 0, total: 0, percent: 0 }
 */
export const getProjectProgress = (tasks: { status: TaskStatus }[]): { done: number; total: number; percent: number } => {
    const done= tasks.filter(task=>task.status === 'DONE').length;
    const total = tasks.length;
    return {done, total,percent: total=== 0 ? 0 : Math.round((done*100)/total)}
}

