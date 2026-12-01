import KanbanDragBoard from '@/components/dashboard/KanbanDragBoard'
import { getAssignedTasks } from '@/lib/tasks/api'
import { getTasksOfMonth } from '@/lib/tasks/groups'

/** Props of {@link KanbanBoard}. */
type KanbanBoardProps = {
    /** The month to show (1st of the month), chosen with the month switcher */
    month: Date
}

/**
 * Kanban view: the assigned tasks due in the chosen month. They are fetched here, on the server;
 * the columns and the drag and drop live in KanbanDragBoard (browser side).
 * Must be rendered inside a <Suspense> (it reads the session cookie at request time).
 *
 * @param props see {@link KanbanBoardProps}
 * @returns the draggable Kanban board filled with the tasks of the month
 */
const KanbanBoard = async ({ month }: KanbanBoardProps) => {
    const tasks = await getAssignedTasks()
    // getTasksOfMonth keeps the tasks due in the month of the date it receives
    const tasksOfMonth = getTasksOfMonth(tasks, month)

    return <KanbanDragBoard tasks={tasksOfMonth} />
}

export default KanbanBoard
