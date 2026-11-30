import type { ProfileData, User } from '@/types'
import { authFetch } from '@/lib/api/client';

/**
 * Asks the backend who is logged in (GET /auth/profile), using the token stored in the session cookie.
 * Server only.
 *
 * @returns the user, or null when nobody is logged in (no cookie, or the token is rejected) or the call fails
 * @throws  the redirect to /api/logout of authFetch when the backend answers 401
 */
export const getCurrentUser = async (): Promise<User | null> => {
    const res = await authFetch<ProfileData>('/auth/profile')
    return res.success ? res.data.user : null
}
