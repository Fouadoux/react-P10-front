import { Suspense } from 'react'
import AccountDetails from '@/components/account/AccountDetails'

/**
 * The "Mon compte" page (/account): the user's details and the form to change them, shown with a loading text
 * while the user is read from the backend.
 *
 * @returns the account page content (inside the logged-in layout)
 */
export default function AccountPage() {
    return (
        <div className="px-4 py-8 md:px-10 lg:px-[100px] lg:py-12">
            {/* The user comes from the backend (request-time read): streamed behind a Suspense */}
            <Suspense fallback={<p role="status" className="text-neutral-grey-800">Chargement de votre compte…</p>}>
                <AccountDetails />
            </Suspense>
        </div>
    )
}
