import Link from 'next/link'
import { addMonths, isSameMonth, toMonthParam } from '@/lib/dashboard/month'

/** Props of {@link KanbanMonthNav}. */
type KanbanMonthNavProps = {
    /** The month the Kanban shows (1st of the month) */
    month: Date
    /** The current date: when another month is shown, a link brings back to the current one */
    today: Date
}

/** Tailwind classes of the two arrow links (square, same look as the back button of the project page) */
const arrowClass =
    'flex size-10 items-center justify-center rounded-[10px] border border-neutral-grey-200 bg-neutral-white text-neutral-grey-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange'

/**
 * Builds the URL of the Kanban for a given month.
 *
 * @param month any date of the month
 * @returns     the dashboard URL with the Kanban view and that month
 */
const getMonthHref = (month: Date): string => `/dashboard?view=kanban&month=${toMonthParam(month)}`

/**
 * Formats a month for display.
 *
 * @param month any date of the month
 * @returns     the month and year in French, e.g. "novembre 2026"
 */
const formatMonth = (month: Date): string => month.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })

/**
 * Month switcher above the Kanban: "‹  Novembre 2026  ›", plus "Revenir au mois en cours" when another month is shown.
 * Plain links (server component): the month is in the URL, so the page is shareable and the browser's back button works.
 *
 * @param props see {@link KanbanMonthNavProps}
 * @returns the month navigation (a `<nav>`)
 */
const KanbanMonthNav = ({ month, today }: KanbanMonthNavProps) => {
    const previous = addMonths(month, -1)
    const next = addMonths(month, 1)

    return (
        <nav aria-label="Mois affiché" className="flex flex-wrap items-center gap-4">
            <Link href={getMonthHref(previous)} aria-label={`Mois précédent : ${formatMonth(previous)}`} className={arrowClass}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 3L5 8l5 5" />
                </svg>
            </Link>
            {/* aria-live: after a click, screen readers read the new month */}
            <p aria-live="polite" className="min-w-40 text-center font-heading text-lg font-semibold capitalize text-neutral-grey-950">
                {formatMonth(month)}
            </p>
            <Link href={getMonthHref(next)} aria-label={`Mois suivant : ${formatMonth(next)}`} className={arrowClass}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 3l5 5-5 5" />
                </svg>
            </Link>
            {!isSameMonth(month, today) && (
                <Link
                    href="/dashboard?view=kanban"
                    className="text-sm text-brand-dark-orange underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange"
                >
                    Revenir au mois en cours
                </Link>
            )}
        </nav>
    )
}

export default KanbanMonthNav
