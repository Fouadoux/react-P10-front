import Image from 'next/image'
import Link from 'next/link'
import type { DashboardView } from '@/lib/dashboard/view'

/** One chip of the view tabs. */
type Tab = {
    /** The view this chip opens (also put in the URL) */
    view: DashboardView
    /** Text of the chip */
    label: string
    /** Path of the icon shown before the text, in /public */
    icon: string
}

/** The two chips, left to right: "Liste" then "Kanban". */
const TABS: Tab[] = [
    { view: 'list', label: 'Liste', icon: '/icons/icon-list-orange.svg' },
    { view: 'kanban', label: 'Kanban', icon: '/icons/icon-kanban-orange.svg' },
]

/** Props of {@link ViewTabs}. */
type ViewTabsProps = {
    /** The view currently shown: its chip gets the light orange background */
    activeView: DashboardView
}

/**
 * "Liste / Kanban" chips: each one is a link that puts the view in the URL (/dashboard?view=kanban)
 *
 * @param props see {@link ViewTabsProps}
 * @returns the chips, inside a `<nav>`
 */
const ViewTabs = ({ activeView }: ViewTabsProps) => (
    <nav aria-label="Affichage des tâches" className="flex gap-2.5">
        {TABS.map(({ view, label, icon }) => {
            const isActive = view === activeView
            return (
                <Link
                    key={view}
                    href={`/dashboard?view=${view}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-2 rounded-[6px] px-4 py-3 text-sm text-brand-dark-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange ${isActive ? 'bg-brand-light-orange' : 'bg-neutral-white'}`}
                >
                    <Image src={icon} alt="" width={16} height={16} className="size-4 shrink-0" />
                    {label}
                </Link>
            )
        })}
    </nav>
)

export default ViewTabs
