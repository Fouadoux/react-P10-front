'use server'

import { redirect } from 'next/navigation'
import { apiFetch } from '@/lib/api/client'
import { clearSession, setSession } from '@/lib/auth/session'
import type { LoginData } from '@/types'

/** What the login form shows after a submit. */
export type LoginState = {
    /** The error to show under the form, or null when there is none. */
    message: string | null
}

/**
 * Server Action: runs on the server when the login form is submitted. Sends the email and password to
 * POST /auth/login, stores the returned token in the session cookie, then redirects to /dashboard.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `email` and `password`
 * @returns only on failure: `{ message }` with the backend's message, or `'error'` when something threw
 * (on success redirect() ends the action)
 */
export const loginAction = async (_previousState: LoginState, formData: FormData): Promise<LoginState> => {
    // FormData values are `string | File | null`: String() gives us the text the user typed
    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')

    try {
        const res = await apiFetch<LoginData>('/auth/login', null, {
            method: 'POST',
            body: JSON.stringify({email, password})
        })
        if (!res.success) {
            return {message: res.message}
        }
        await setSession(res.data.token)

    } catch (error) {
        console.error(error)
        return {message: 'error'}
    }
    redirect('/dashboard')
}

/** What the registration form shows after a submit. */
export type RegisterState = {
    /** The error to show under the form, or null when there is none. */
    message: string | null
}

/**
 * Server Action: runs on the server when the registration form is submitted. Creates the account with
 * POST /auth/register, stores the returned token in the session cookie (the user is logged in right away),
 * then redirects to /dashboard.
 *
 * @param _previousState the state of the previous submit (unused)
 * @param formData the form fields `email` and `password`
 * @returns only on failure: `{ message }` with the backend's validation errors (joined with ", ") or its message,
 * or `'error'` when something threw (on success redirect() ends the action)
 */
export const registerAction = async (_previousState: RegisterState, formData: FormData): Promise<RegisterState> => {
    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')

    try {
        const response = await apiFetch<LoginData>('/auth/register', null, {
            method: 'POST',
            body: JSON.stringify({email,password}),
        })
        if(!response.success) {
            if(response.data){
                return { message: response.data.errors.map(e => e.message).join(', ') }
            }
            return { message: response.message}
        }
        await setSession(response.data.token)
    }catch (error) {
        console.error(error)
        return {message: 'error'}
    }
    redirect('/dashboard')
}

/**
 * Server Action: deletes the session cookie, then sends the visitor back to the login page.
 * No backend call is made.
 *
 * @returns nothing: redirect() ends the action
 */
export const logoutAction = async (): Promise<void> => {
    await clearSession()
    redirect('/login')
}
