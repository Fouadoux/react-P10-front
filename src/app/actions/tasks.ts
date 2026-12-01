'use server'

import { revalidatePath } from 'next/cache'
import { authFetch } from '@/lib/api/client'
import type { CreateTaskData, TaskStatus } from '@/types'

/** State shared by the task forms (create, edit, delete), also used by the comment actions. */
export type TaskFormState = {
    /** The error to show, or null when there is none. */
    message: string | null
    /** true once the action worked: the form uses it to close the modal. */
    success: boolean
}

/**
 * Server Action: runs on the server when the "Créer une tâche" form is submitted. Creates the task
 * (POST /projects/:id/tasks); that call sends no status, so a status other than TODO is then set with
 * PUT /projects/:id/tasks/:taskId (a failure of that second call is not reported). Revalidates the project page.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId`, `title`, `description`, `dueDate`, `assigneeIds` (several values)
 * and `status` (TODO when absent)
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const createTaskAction = async (_previousState: TaskFormState, formData: FormData): Promise<TaskFormState> => {
    const title = String(formData.get('title') ?? '')
    const description = String(formData.get('description') ?? '')
    const dueDate = String(formData.get('dueDate') ?? '')
    const assigneeIds = formData.getAll('assigneeIds').map(String)
    const projectId = String(formData.get('projectId') ?? '')
    const status = String(formData.get('status') ?? 'TODO')

    const response = await authFetch<CreateTaskData>(`/projects/${projectId}/tasks`, {
        method: 'POST',
        body: JSON.stringify({ title, description, dueDate, assigneeIds }),
    })
    if (!response.success) {
        if (response.data) {
            return { message: response.data.errors.map(e => e.message).join(', '), success: false }
        }
        return { message: response.message, success: false }
    }

    if (status !== 'TODO') {
        await authFetch(`/projects/${projectId}/tasks/${response.data.task.id}`, {
            method: 'PUT',
            body: JSON.stringify({ status }),
        })
    }

    revalidatePath(`/projects/${projectId}`)
    return { message: null, success: true }
}

/**
 * Server Action: runs when the "Modifier" form of a task is submitted. Sends every field
 * (PUT /projects/:id/tasks/:taskId), then revalidates the project page.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId`, `taskId`, `title`, `description`, `dueDate`,
 * `assigneeIds` (several values) and `status`
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const updateTaskAction = async (_previousState: TaskFormState, formData: FormData): Promise<TaskFormState> => {
    const title = String(formData.get('title') ?? '')
    const description = String(formData.get('description') ?? '')
    const dueDate = String(formData.get('dueDate') ?? '')
    const assigneeIds = formData.getAll('assigneeIds').map(String)
    const projectId = String(formData.get('projectId') ?? '')
    const taskId= String(formData.get('taskId') ?? '')
    const status= String(formData.get('status') ?? '')

    const response = await authFetch<TaskFormState>(`/projects/${projectId}/tasks/${taskId}`,
    {
        method: 'PUT',
        body: JSON.stringify({ title, description, dueDate, assigneeIds, status })
    })

    if (!response.success) {
        if (response.data) {
            return { message: response.data.errors.map(e => e.message).join(', '), success: false }
        }
        return { message: response.message, success: false }
    }

    revalidatePath(`/projects/${projectId}`)
    return { message: null, success: true }
}

/**
 * Server Action: runs when the deletion of a task is confirmed. Deletes it (DELETE /projects/:id/tasks/:taskId),
 * then revalidates the project page.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId` and `taskId`
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const deleteTaskAction = async (_previousState: TaskFormState, formData: FormData): Promise<TaskFormState> => {
    const projectId = String(formData.get('projectId') ?? '')
    const taskId= String(formData.get('taskId') ?? '')
    const response = await authFetch<TaskFormState>(`/projects/${projectId}/tasks/${taskId}`,
        {
            method: 'DELETE',
        })

    if (!response.success) {
        if (response.data) {
            return { message: response.data.errors.map(e => e.message).join(', '), success: false }
        }
        return { message: response.message, success: false }
    }

    revalidatePath(`/projects/${projectId}`)
    return { message: null, success: true }
}

/**
 * Server Action: runs when a task is dropped in another column of the Kanban. Only its status changes
 * (PUT /projects/:id/tasks/:taskId with `{ status }`), then the project page is revalidated.
 * Called directly from the browser, not through a form.
 *
 * @param projectId the project of the task
 * @param taskId the dropped task
 * @param status the status of the target column; anything other than TODO, IN_PROGRESS or DONE is refused
 * @returns `{ message: null, success: true }`, or `success: false` with a message (refused status,
 * the backend's validation errors joined with ", ", or its message)
 */
export const updateTaskStatusAction = async (projectId: string, taskId: string, status: TaskStatus): Promise<TaskFormState> => {
    if(status!='TODO' && status!='IN_PROGRESS' && status!='DONE'){
        return { message: 'erreur de status', success: false }
    }
    const response = await authFetch<TaskFormState>(`/projects/${projectId}/tasks/${taskId}`,
        {
            method: 'PUT',
            body: JSON.stringify({ status }),
        })

    if (!response.success) {
        if (response.data) {
            return { message: response.data.errors.map(e => e.message).join(', '), success: false }
        }
        return { message: response.message, success: false }
    }

    revalidatePath(`/projects/${projectId}`)
    return { message: null, success: true }
}
