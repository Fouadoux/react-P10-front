import { getMonthGrid, groupTasksByDay } from '@/lib/tasks/calendar'
import { STATUS_CLASSES, STATUS_LABELS } from '@/lib/tasks/labels'
import type { ProjectTask } from '@/types'

/** Props of {@link TaskCalendar}. */
type TaskCalendarProps = {
    /** The tasks to show (already filtered by the search box and the status dropdown) */
    tasks: ProjectTask[]
    /** The current date, given by the server so that the month is the same on both sides */
    today: Date
}

/** Full names (read by screen readers) and short names (shown) of the columns, Monday first */
const WEEKDAYS = [
    { long: 'lundi', short: 'Lun' },
    { long: 'mardi', short: 'Mar' },
    { long: 'mercredi', short: 'Mer' },
    { long: 'jeudi', short: 'Jeu' },
    { long: 'vendredi', short: 'Ven' },
    { long: 'samedi', short: 'Sam' },
    { long: 'dimanche', short: 'Dim' },
]

/** The statuses explained by the legend above the grid, in the order of the workflow */
const LEGEND = ['TODO', 'IN_PROGRESS', 'DONE'] as const

/** Small colored dot placed before each task: it repeats the status color when the chip text is long */
const STATUS_DOT_CLASSES: Record<ProjectTask['status'], string> = {
    TODO: 'bg-status-todo-text',
    IN_PROGRESS: 'bg-status-progress-text',
    DONE: 'bg-status-done-text',
    CANCELLED: 'bg-neutral-grey-500',
}

/**
 * Calendar view of the project's tasks: one table for the current month, each task written in the cell of its due day
 * (colored by status), today's day highlighted.
 * Tasks without a due date are listed under the grid ("Sans échéance"); tasks due in another month are only counted
 * there, with a pointer to the "Liste" view.
 *
 * @param props see {@link TaskCalendarProps}
 * @returns the month table and, when needed, the tasks that do not fit in it
 */
const TaskCalendar = ({ tasks, today }: TaskCalendarProps) => {
    const weeks = getMonthGrid(today)
    const tasksByDay = groupTasksByDay(tasks, today)
    const monthLabel = today.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
    const tasksWithoutDay = tasks.filter(task => !task.dueDate)
    const tasksOfOtherMonths = tasks.length - tasksWithoutDay.length - [...tasksByDay.values()].flat().length

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-heading text-lg font-semibold capitalize text-neutral-grey-950">{monthLabel}</h3>
                <ul aria-label="Légende des couleurs" className="flex flex-wrap items-center gap-4 text-xs text-neutral-grey-500">
                    {LEGEND.map(status => (
                        <li key={status} className="flex items-center gap-2">
                            <span aria-hidden="true" className={`size-2 rounded-full ${STATUS_DOT_CLASSES[status]}`} />
                            {STATUS_LABELS[status]}
                        </li>
                    ))}
                </ul>
            </div>
            {/* On a narrow screen the grid scrolls sideways: the zone takes the focus so it can be scrolled with the arrow keys.
                `relative` keeps the screen-reader texts (absolutely positioned) inside the zone, or they would widen the page. */}
            <div
                tabIndex={0}
                role="region"
                aria-label={`Calendrier de ${monthLabel}`}
                className="relative overflow-x-auto rounded-[10px] border border-neutral-grey-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange"
            >
                <table className="w-full min-w-[720px] table-fixed border-collapse">
                    {/* The visible title is the <h3> above; the caption names the table for screen readers */}
                    <caption className="sr-only">Échéances de {monthLabel}</caption>
                    <thead>
                        <tr>
                            {WEEKDAYS.map(({ long, short }, index) => (
                                <th
                                    key={long}
                                    scope="col"
                                    className={`border-b border-neutral-grey-200 bg-neutral-grey-50 px-3 py-3 text-left text-xs font-medium uppercase tracking-wide text-neutral-grey-500 ${index > 0 ? 'border-l' : ''}`}
                                >
                                    <abbr title={long} className="no-underline">{short}</abbr>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {weeks.map((week, weekIndex) => (
                            <tr key={weekIndex}>
                                {week.map((day, dayIndex) => {
                                    // An empty cell: the day belongs to the previous or the next month
                                    // Lines between the cells: none on the left of Monday nor under the last week (the rounded border is there)
                                    const borders = `${dayIndex > 0 ? 'border-l' : ''} ${weekIndex < weeks.length - 1 ? 'border-b' : ''} border-neutral-grey-200`
                                    if (day === null) {
                                        return <td key={dayIndex} className={`h-32 bg-neutral-grey-50 ${borders}`} />
                                    }
                                    const date = new Date(today.getFullYear(), today.getMonth(), day)
                                    const isToday = day === today.getDate()
                                    // Saturday and Sunday are the last two columns
                                    const isWeekend = dayIndex >= 5
                                    const dayTasks = tasksByDay.get(day) ?? []
                                    // Grey cells are the days of the other months: the weekend only gets a grey number, to stay distinct from them
                                    const background = isToday ? 'bg-brand-light-orange/40' : 'bg-neutral-white'
                                    return (
                                        <td
                                            key={dayIndex}
                                            aria-current={isToday ? 'date' : undefined}
                                            className={`h-32 p-2 align-top ${background} ${borders}`}
                                        >
                                            <time
                                                dateTime={`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`}
                                                className={`mb-2 flex size-7 items-center justify-center rounded-full text-xs font-medium ${isToday ? 'bg-brand-dark-orange text-neutral-white' : isWeekend ? 'text-neutral-grey-500' : 'text-neutral-grey-800'}`}
                                            >
                                                {/* Screen readers get the full date, sighted users the day number */}
                                                <span aria-hidden="true">{day}</span>
                                                <span className="sr-only">
                                                    {date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                                                </span>
                                            </time>
                                            {dayTasks.length > 0 && (
                                                <ul className="flex flex-col gap-1">
                                                    {dayTasks.map(task => (
                                                        <li
                                                            key={task.id}
                                                            title={task.title}
                                                            className={`flex items-start gap-1.5 rounded-[6px] px-2 py-1 text-xs leading-4 ${STATUS_CLASSES[task.status]}`}
                                                        >
                                                            <span aria-hidden="true" className={`mt-1.5 size-1.5 shrink-0 rounded-full ${STATUS_DOT_CLASSES[task.status]}`} />
                                                            {/* Two lines at most, then "…": the full title is in the tooltip */}
                                                            <span className="line-clamp-2 break-words">
                                                                {/* The status is also given by the color: say it in words too */}
                                                                <span className="sr-only">{STATUS_LABELS[task.status]} : </span>
                                                                {task.title}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </td>
                                    )
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {tasksWithoutDay.length > 0 && (
                <section aria-labelledby="calendar-no-due-date" className="flex flex-col gap-2">
                    <h3 id="calendar-no-due-date" className="font-heading text-base font-semibold text-neutral-grey-950">Sans échéance</h3>
                    <ul className="flex flex-wrap gap-2">
                        {tasksWithoutDay.map(task => (
                            <li key={task.id} className={`flex items-center gap-1.5 rounded-[6px] px-3 py-1 text-xs ${STATUS_CLASSES[task.status]}`}>
                                <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${STATUS_DOT_CLASSES[task.status]}`} />
                                <span className="sr-only">{STATUS_LABELS[task.status]} : </span>
                                {task.title}
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {tasksOfOtherMonths > 0 && (
                <p className="text-sm text-neutral-grey-500">
                    {tasksOfOtherMonths === 1
                        ? '1 autre tâche est prévue un autre mois : elle est visible dans la vue Liste.'
                        : `${tasksOfOtherMonths} autres tâches sont prévues un autre mois : elles sont visibles dans la vue Liste.`}
                </p>
            )}
        </div>
    )
}

export default TaskCalendar
