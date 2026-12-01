import { Suspense } from 'react'
import DashboardContent from '@/components/dashboard/DashboardContent'
import Greeting from '@/components/dashboard/Greeting'
import CreateProjectModal from '@/components/projects/manage/CreateProjectModal'

/** Props of {@link DashboardPage}, given by Next. */
type DashboardPageProps = {
    /** Query string of the URL, e.g. `{ view: 'kanban' }` for /dashboard?view=kanban (the selected tab). */
    searchParams: Promise<{ view?: string; month?: string }>
}

/**
 * The "Tableau de bord" page (/dashboard): title, greeting, "Créer un projet" button, then the tabs with the user's
 * tasks as a list or as a Kanban board (chosen with `?view=`).
 *
 * @param props see {@link DashboardPageProps}
 * @returns the dashboard page content (inside the logged-in layout)
 */
export default function DashboardPage({ searchParams }: DashboardPageProps) {
    return (
        <div className="flex flex-col gap-8 px-4 py-8 md:px-10 lg:gap-10 lg:px-[100px] lg:py-12">
            <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="flex flex-col gap-3">
                    <h1 className="font-heading text-2xl font-semibold text-neutral-grey-950">Tableau de bord</h1>
                    {/* The greeting needs the user (request-time read): empty line of the same height while loading */}
                    <Suspense fallback={<p className="h-6" />}>
                        <Greeting />
                    </Suspense>
                </div>
                <CreateProjectModal />
            </div>
            {/* Tabs and their content depend on the URL (?view=...): request-time read, hence the Suspense */}
            <Suspense fallback={<p role="status" className="text-neutral-grey-800">Chargement…</p>}>
                <DashboardContent searchParams={searchParams} />
            </Suspense>
        </div>
    )
}
