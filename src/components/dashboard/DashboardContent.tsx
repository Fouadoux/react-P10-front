import { Suspense } from 'react'
import KanbanBoard from '@/components/dashboard/KanbanBoard'
import ViewTabs from '@/components/dashboard/ViewTabs'
import AssignedTasks from '@/components/tasks/AssignedTasks'
import { getDashboardView } from '@/lib/dashboard/view'

/** Props of {@link DashboardContent}. */
type DashboardContentProps = {
    /** Query string of the page, e.g. { view: 'kanban' } for /dashboard?view=kanban */
    searchParams: Promise<{ view?: string }>
}

/**
 * Tabs + the view they select (the list of assigned tasks, or the Kanban), each view with its own loading message.
 * Async server component. Reading the URL's query string is a request-time read:
 * the page must render this component inside a <Suspense>.
 *
 * @param props see {@link DashboardContentProps}
 * @returns the "Liste / Kanban" tabs followed by the selected view
 */
const DashboardContent = async ({ searchParams }: DashboardContentProps) => {
    const { view: rawView } = await searchParams
    const view = getDashboardView(rawView)

    return (
        <div className="flex flex-col gap-8">
            <ViewTabs activeView={view} />
            {view === 'list' ? (
                <Suspense fallback={<p role="status" className="text-neutral-grey-800">Chargement de vos tâches…</p>}>
                    <AssignedTasks />
                </Suspense>
            ) : (
                <Suspense fallback={<p role="status" className="text-neutral-grey-800">Chargement de vos tâches…</p>}>
                    <KanbanBoard />
                </Suspense>
            )}
        </div>
    )
}

export default DashboardContent
