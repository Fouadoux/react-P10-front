import { getCurrentUser } from '@/lib/auth/currentUser'
import { getDisplayName } from '@/lib/users/displayName'

/**
 * "Bonjour Alice Dupont, ..." line under the dashboard title.
 * Async server component: it fetches the user on the server at request time, so it must be rendered inside a <Suspense>.
 *
 * @returns the greeting paragraph
 */
const Greeting = async () => {
    const user = await getCurrentUser()

    return (
        <p className="text-base text-neutral-grey-950">
            Bonjour {getDisplayName(user)}, voici un aperçu de vos projets et tâches
        </p>
    )
}

export default Greeting
