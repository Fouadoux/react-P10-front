import type { ApiResponse } from '@/types'
import { getToken } from '@/lib/auth/session';
import { redirect } from 'next/navigation';

/** Base URL of the backend. Read on the server only: no NEXT_PUBLIC_ prefix, so the browser never sees this URL. */
const API_URL = process.env.API_URL

/**
 * Calls the Abricot back-end and returns its JSON envelope.
 * Sends JSON (Content-Type: application/json) and, when a token is given, the header "Authorization: Bearer <token>".
 * Never throws: a missing API_URL, an answer that is not JSON or a network error all give a fabricated ApiError.
 *
 * @param path  endpoint path, e.g. "/dashboard/stats"
 * @param token the user's JWT (from the session cookie), or null for public endpoints like /auth/login
 * @param init  fetch options (method, body...), optional; its headers are replaced by the ones above
 * @returns     always an ApiResponse<T>: the back's own JSON (with the HTTP `status` added on failures),
 *              or a fabricated ApiError if the network fails
 */
export const apiFetch = async <T>(
    path: string,
    token: string | null,
    init?: RequestInit,
): Promise<ApiResponse<T>> => {
    if (!API_URL) {
        return {success: false, message: 'API_URL is undefined', error: 'API_URL is undefined'}
    }
    try {
        const response = await fetch(`${API_URL}${path}`, {
            ...init, headers: {
                'Content-Type': 'application/json',
                ...(token ? {'Authorization': `Bearer ${token}`} : {})
            }
        })

        const contentType = response.headers.get('content-type')

        if (!contentType?.includes('application/json')) {
            return { success: false, message: 'Response is not JSON', error: 'INVALID_RESPONSE', status: response.status }
        }

        const body = await response.json() as ApiResponse<T>
        // Keep the HTTP status on failures: callers need it to tell "token refused" (401) from other errors
        return body.success ? body : { ...body, status: response.status }
    } catch (error: unknown) {
        return {
            success: false,
            error: error instanceof Error ? error.message : 'UNKNOWN_ERROR',
            message: 'Failed to fetch.'
        }
    }
}

/**
 * Calls the back-end as the logged-in user: same as apiFetch, with the JWT read from the session cookie.
 * Server only (it reads the request's cookies).
 *
 * @param path endpoint path, e.g. "/projects"
 * @param init fetch options (method, body...), optional
 * @returns    the ApiResponse<T> of apiFetch, or an ApiError "Not logged in" (no request sent) when there is no cookie
 * @throws     the redirect of next/navigation to /api/logout when the backend refuses the token (401):
 *             the session cookie is cleared there, then the user lands on the login page
 */
export const authFetch = async <T>(path: string, init?: RequestInit): Promise<ApiResponse<T>> => {
    const token = await getToken()
    if (!token) return { success: false, message: 'Not logged in' }
    const res= await apiFetch<T>(path, token, init)
    if(!res.success && res.status === 401) {
        redirect('/api/logout')
    }
    return res
}
