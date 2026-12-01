import type { Task } from '@/types';
import { formatDueDate } from '@/lib/tasks/labels';
import Image from 'next/image';

/** Props of {@link TaskMeta}. */
type TaskMetaProps = {
    /** The task whose project, due date and comments are shown. */
    task: Task;
}

/**
 * The small grey line under a task: project name, due date ("Inconnue" when there is none) and number of comments,
 * each with its icon, separated by "|".
 *
 * @param props see {@link TaskMetaProps}
 * @returns the line, as a `<p>`
 */
const TaskMeta = ({task}: TaskMetaProps) => {
    return (

        <p className="flex flex-wrap items-center gap-3 text-xs text-neutral-grey-500">
                <span className="flex items-center gap-2">
                    <Image src="/icons/icon-folder-grey.svg" alt="Projet" width={18} height={14}/>
                    {task.project.name}
                </span>
            <span aria-hidden="true">|</span>
            <span className="flex items-center gap-2">
                    <Image src="/icons/icon-calendar-grey.svg" alt="Échéance" width={15} height={17}/>
                {formatDueDate(task.dueDate)}
                </span>
            <span aria-hidden="true">|</span>
            <span className="flex items-center gap-2">
                    <Image src="/icons/icon-comment-grey.svg" alt="Commentaires" width={15} height={15}/>
                {task.comments.length}
                </span>
        </p>
    )
}


export default TaskMeta;
