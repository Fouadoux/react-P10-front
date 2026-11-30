import Menu from '@/components/layout/Menu'
import { getCurrentUser } from '@/lib/auth/currentUser'
import { getInitials } from '@/lib/users/initials'

/**
 * Reads the logged-in user (a request-time read) and shows the menu with their initials.
 * Async server component: the user is fetched on the server.
 * Rendered inside a <Suspense> by the layout so it doesn't block the rest of the page.
 *
 * @returns the top menu bar, with the user's initials in the avatar
 */
const UserMenu = async () => {
    const user = await getCurrentUser()
    return <Menu initials={getInitials(user)} />
}

export default UserMenu
