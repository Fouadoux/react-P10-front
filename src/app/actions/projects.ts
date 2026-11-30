'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { authFetch } from '@/lib/api/client'
import type { CreateProjectData } from '@/types'

/** State shared by the project forms (create, edit, delete, add or remove a contributor). */
export type CreateProjectState = {
    /** The error to show, or null when there is none. */
    message: string | null
    /** true once the action worked (e.g. the project is created): the form uses it to close the modal. */
    success: boolean
}

/**
 * Server Action: runs on the server when the "Créer un projet" form is submitted. Creates the project
 * (POST /projects) with its contributors, revalidates /projects, then redirects to the new project's page.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `name`, `description` and `contributors` (emails separated by commas)
 * @returns only on failure: `success: false` with the backend's validation errors (joined with ", ") or its message
 * (on success redirect() ends the action)
 */
export const createProjectAction = async (_previousState: CreateProjectState, formData: FormData): Promise<CreateProjectState> => {
    const name = String(formData.get('name') ?? '')
    const description = String(formData.get('description') ?? '')
    const contributors = String(formData.get('contributors') ?? '').split(',')
        .map(email => email.trim())
        .filter(email => email !== '');

    const response = await authFetch<CreateProjectData>('/projects', {
        method: 'POST',
        body: JSON.stringify({ name, description, contributors }),
    })
    if (!response.success) {
        if (response.data) {
            return { message: response.data.errors.map(e => e.message).join(', '), success: false }
        }
        return { message: response.message, success: false }
    }
    revalidatePath('/projects')
    // The new project's page: redirect() ends the action, nothing is returned after it
    redirect(`/projects/${response.data.project.id}`)
}

/**
 * Server Action: runs when the edit form of a project is submitted. Sends the new name and description
 * (PUT /projects/:id), then revalidates the project page and /projects.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId`, `name` and `description`
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const updateProjectAction = async (_previousState: CreateProjectState, formData: FormData): Promise<CreateProjectState> => {
    const name = String(formData.get('name') ?? '')
    const description = String(formData.get('description') ?? '')
    const projectId = String(formData.get('projectId') ?? '')

    const response = await authFetch<CreateProjectData>(`/projects/${projectId}`, {
        method: 'PUT',
        body: JSON.stringify({ name, description }),
    })
    if (!response.success) {
        if (response.data) {
            return { message: response.data.errors.map(e => e.message).join(', '), success: false }
        }
        return { message: response.message, success: false }
    }
    revalidatePath(`/projects/${projectId}`)
    revalidatePath('/projects')
    return { message: null, success: true }
}

/**
 * Server Action: adds a contributor to a project by email (POST /projects/:id/contributors),
 * then revalidates the project page.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId` and `email`
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const addContributorAction = async (_previousState: CreateProjectState, formData: FormData): Promise<CreateProjectState> => {
    const email = String(formData.get('email') ?? '').trim()
    const projectId = String(formData.get('projectId') ?? '')

    const response = await authFetch<null>(`/projects/${projectId}/contributors`, {
        method: 'POST',
        body: JSON.stringify({ email }),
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
 * Server Action: removes a contributor from a project (DELETE /projects/:id/contributors/:userId),
 * then revalidates the project page.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `projectId` and `userId` (the contributor to remove)
 * @returns `{ message: null, success: true }`, or `success: false` with the backend's validation errors
 * (joined with ", ") or its message
 */
export const removeContributorAction = async (_previousState: CreateProjectState, formData: FormData): Promise<CreateProjectState> => {
    const userId = String(formData.get('userId') ?? '')
    const projectId = String(formData.get('projectId') ?? '')

    const response = await authFetch<null>(`/projects/${projectId}/contributors/${userId}`, {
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
 * Server Action: runs when the deletion of a project is confirmed. Deletes it (DELETE /projects/:id),
 * revalidates /projects, then redirects there.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form field `projectId`
 * @returns only on failure: `success: false` with the backend's validation errors (joined with ", ") or its message
 * (on success redirect() ends the action)
 */
export const deleteProjectAction = async (_previousState: CreateProjectState, formData: FormData): Promise<CreateProjectState> => {
    const projectId = String(formData.get('projectId') ?? '')

    const response = await authFetch<CreateProjectData>(`/projects/${projectId}`,
        {
            method: 'DELETE',
        })

    if (!response.success) {
        if (response.data) {
            return { message: response.data.errors.map(e => e.message).join(', '), success: false }
        }
        return { message: response.message, success: false }
    }

    revalidatePath(`/projects`)
    redirect(`/projects`)
}
