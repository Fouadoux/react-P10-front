import { cookies } from 'next/headers'
import { SESSION_COOKIE } from './constants'

/**
 * Reads the JWT from the request's cookies (server side only).
 *
 * @returns the token, or null when the session cookie is absent
 */
export const getToken = async (): Promise<string | null> => {
    const cookieStore = await cookies()
    return cookieStore.get(SESSION_COOKIE)?.value ?? null
}

/**
 * Stores the JWT in the session cookie after a successful login or registration (server side only:
 * a Server Action or a Route Handler). The cookie is httpOnly (JavaScript in the browser cannot read it),
 * lasts 7 days, is sent on the whole site, with sameSite "lax", and only over HTTPS in production.
 *
 * @param token the JWT returned by the backend
 */
export const setSession = async (token: string): Promise<void> => {
    const cookieStore = await cookies()
    cookieStore.set(SESSION_COOKIE,token,{
        httpOnly:true,
        maxAge: 60 * 60 * 24 * 7,
        secure:process.env.NODE_ENV==='production',
        sameSite:'lax',
        path: '/',
    })
}

/**
 * Deletes the session cookie: the user is logged out (server side only: a Server Action or a Route Handler).
 */
export const clearSession = async (): Promise<void> => {
    const cookieStore = await cookies()
    cookieStore.delete(SESSION_COOKIE)
}
