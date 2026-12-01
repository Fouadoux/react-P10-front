import Link from 'next/link'
import type { Task } from '@/types'
import { STATUS_LABELS, STATUS_CLASSES } from '@/lib/tasks/labels'
import TaskMeta from '@/components/tasks/TaskMeta';

/** Props of {@link TaskCard}. */
type TaskCardProps = {
    /** The task to show, as returned by GET /dashboard/assigned-tasks. */
    task: Task
}

/**
 * A task of the "Mes tâches assignées" list: title, description, status badge, project, due date and comment count,
 * with a "Voir" link to the project page.
 *
 * @param props see {@link TaskCardProps}
 * @returns the task card (an `<article>`)
 */
const TaskCard = ({task}: TaskCardProps) => (
    <article
        className="flex flex-col gap-6 rounded-[10px] border border-neutral-grey-200 bg-neutral-white px-5 py-6 sm:flex-row sm:items-stretch sm:justify-between md:px-9 md:py-8">
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <h3 className="text-base font-medium text-neutral-grey-950">{task.title}</h3>
                {task.description && <p className="text-sm text-neutral-grey-500">{task.description}</p>}
            </div>
            <TaskMeta task={task}/>
        </div>
        {/* On a phone the badge and the link sit on one line under the text; from 640px they form a column on the right */}
        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
            <span className={`rounded-full px-3 py-1 text-xs ${STATUS_CLASSES[task.status]}`}>
                {STATUS_LABELS[task.status]}
            </span>
            <Link
                href={`/projects/${task.projectId}`}
                className="rounded-[6px] bg-neutral-grey-950 px-8 py-3 text-sm text-neutral-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange"
            >
                Voir
            </Link>
        </div>
    </article>
)

export default TaskCard
