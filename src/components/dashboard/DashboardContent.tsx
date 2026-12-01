import { connection } from 'next/server'
import { Suspense } from 'react'
import KanbanBoard from '@/components/dashboard/KanbanBoard'
import KanbanMonthNav from '@/components/dashboard/KanbanMonthNav'
import ViewTabs from '@/components/dashboard/ViewTabs'
import AssignedTasks from '@/components/tasks/AssignedTasks'
import { getShownMonth } from '@/lib/dashboard/month'
import { getDashboardView } from '@/lib/dashboard/view'

/** Props of {@link DashboardContent}. */
type DashboardContentProps = {
    /** Query string of the page, e.g. { view: 'kanban', month: '2026-11' } for /dashboard?view=kanban&month=2026-11 */
    searchParams: Promise<{ view?: string; month?: string }>
}

/**
 * Tabs + the view they select (the list of assigned tasks, or the Kanban), each view with its own loading message.
 * Async server component. Reading the URL's query string is a request-time read:
 * the page must render this component inside a <Suspense>.
 *
 * @param props see {@link DashboardContentProps}
 * @returns the "Liste / Kanban" tabs followed by the selected view (the Kanban with its month switcher)
 */
const DashboardContent = async ({ searchParams }: DashboardContentProps) => {
    const { view: rawView, month: rawMonth } = await searchParams
    const view = getDashboardView(rawView)
    // connection() tells Next to wait for the real request: without it, Next 16 refuses `new Date()` while it prerenders the page
    await connection()
    const today = new Date()
    const month = getShownMonth(rawMonth, today)

    return (
        <div className="flex flex-col gap-8">
            <ViewTabs activeView={view} />
            {view === 'list' ? (
                <Suspense fallback={<p role="status" className="text-neutral-grey-800">Chargement de vos tâches…</p>}>
                    <AssignedTasks />
                </Suspense>
            ) : (
                <>
                    {/* Outside the Suspense: the month switcher shows at once, while the tasks load */}
                    <KanbanMonthNav month={month} today={today} />
                    <Suspense fallback={<p role="status" className="text-neutral-grey-800">Chargement de vos tâches…</p>}>
                        <KanbanBoard month={month} />
                    </Suspense>
                </>
            )}
        </div>
    )
}

export default DashboardContent
