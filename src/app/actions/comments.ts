'use server'
import { authFetch } from '@/lib/api/client';
import { revalidatePath } from 'next/cache';
import type { TaskFormState } from '@/app/actions/tasks';


/**
 * Server Action: runs when the comment form of a task is submitted. Posts the comment
 * (POST /projects/:id/tasks/:taskId/comments), then revalidates the project page so it appears.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId`, `taskId` and `content` (the comment text)
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const createCommentAction = async (_previousState: TaskFormState, formData: FormData): Promise<TaskFormState> => {
    const projectId = String(formData.get('projectId') ?? '')
    const taskId = String(formData.get('taskId') ?? '')
    const content = String(formData.get('content') ?? '').trim()

    const response = await authFetch<null>(`/projects/${projectId}/tasks/${taskId}/comments`, {
        method: 'POST',
        body: JSON.stringify({ content }),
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
 * Server Action: runs when a comment is edited. The backend only lets the author do it.
 * Sends the new text (PUT /projects/:id/tasks/:taskId/comments/:commentId), then revalidates the project page.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId`, `taskId`, `commentId` and `content` (the new text)
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const updateCommentAction = async (_previousState: TaskFormState, formData: FormData): Promise<TaskFormState> => {
    const projectId = String(formData.get('projectId') ?? '')
    const taskId = String(formData.get('taskId') ?? '')
    const commentId = String(formData.get('commentId') ?? '')
    const content = String(formData.get('content') ?? '').trim()

    const response = await authFetch<null>(`/projects/${projectId}/tasks/${taskId}/comments/${commentId}`, {
        method: 'PUT',
        body: JSON.stringify({ content }),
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
 * Server Action: runs when the deletion of a comment is confirmed.
 * Deletes it (DELETE /projects/:id/tasks/:taskId/comments/:commentId), then revalidates the project page.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId`, `taskId` and `commentId`
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const deleteCommentAction = async (_previousState: TaskFormState, formData: FormData): Promise<TaskFormState> => {
    const projectId = String(formData.get('projectId') ?? '')
    const taskId = String(formData.get('taskId') ?? '')
    const commentId = String(formData.get('commentId') ?? '')

    const response = await authFetch<null>(`/projects/${projectId}/tasks/${taskId}/comments/${commentId}`, {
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
