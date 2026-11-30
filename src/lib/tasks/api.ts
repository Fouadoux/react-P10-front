import { authFetch } from '@/lib/api/client'
import type { AssignedTasksData, Task } from '@/types'

/**
 * Asks the backend for the tasks assigned to the logged-in user (GET /dashboard/assigned-tasks). Server only.
 * (An expired token never gets here: authFetch has already redirected to /api/logout.)
 *
 * @returns the tasks, with their project, assignees and comments, in the order chosen by the backend
 *          (by priority, then due date); the dashboard list sorts them again with sortByStatusThenDueDate
 * @throws  an Error with the backend's message when the backend fails: the nearest error.tsx shows the error page
 */
export const getAssignedTasks = async (): Promise<Task[]> => {
    const res = await authFetch<AssignedTasksData>('/dashboard/assigned-tasks')
    if (!res.success) {
        throw new Error(res.message)
    }
    return res.data.tasks
}
