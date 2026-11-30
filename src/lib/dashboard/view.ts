/**
 * The two ways to look at the dashboard tasks (chosen with the tabs, stored in the URL: /dashboard?view=kanban):
 * - 'list' = the list of assigned tasks (the default)
 * - 'kanban' = the board with one column per status
 */
export type DashboardView = 'list' | 'kanban'

/**
 * Turns the `view` value found in the URL into a valid dashboard view.
 *
 * @param rawView what the URL contains after "?view=" (any text, or undefined when absent)
 * @returns       the view to display: 'kanban' only for exactly "kanban", 'list' otherwise
 *
 * @example
 * getDashboardView('kanban')  // 'kanban'
 * getDashboardView('foo')     // 'list'
 * getDashboardView(undefined) // 'list'
 */
export const getDashboardView = (rawView: string | undefined): DashboardView => {
    if (rawView === 'kanban') return 'kanban'
    return 'list'
}
