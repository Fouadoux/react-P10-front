import type { UserSummary } from '@/types'

/**
 * Builds the letters displayed in the avatar (e.g. "Alice Dupont" -> "AD").
 *
 * @param user a user (the logged-in one, or a project member), or null if none.
 *             Only name and email are read, so both User and UserSummary fit.
 * @returns    the initials in upper case, never an empty string ("?" when there is nothing to use)
 *
 * @example
 * getInitials({ name: 'Alice Marie Dupont', email: 'alice@mail.com' }) // 'AD'
 * getInitials({ name: 'alice', email: 'alice@mail.com' })              // 'A'
 * getInitials({ name: null, email: 'bob@mail.com' })                   // 'B'
 * getInitials(null)                                                    // '?'
 */
export const getInitials = (user: Pick<UserSummary, 'name' | 'email'> | null): string => {
    if (!user) return '?'

    // trim() BEFORE the emptiness test; "?." avoids a crash when name is null
    const name = user.name?.trim() || user.email.trim()
    if (!name) return '?'

    const words = name.split(/\s+/)
    const first = words[0].charAt(0)

    // One word: a single letter ("Alice" -> "A")
    if (words.length === 1) return first.toUpperCase()

    // Two words or more: first + last ("Alice Marie Dupont" -> "AD")
    const last = words[words.length - 1].charAt(0)
    return (first + last).toUpperCase()
}
