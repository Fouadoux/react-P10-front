import Link from 'next/link'
import CreateTaskModal from '@/components/projects/tasks/CreateTaskModal'
import AiTasksButton from '@/components/projects/ai/AiTasksButton'
import DeleteProjectButton from '@/components/projects/manage/DeleteProjectButton'
import EditProjectModal from '@/components/projects/manage/EditProjectModal'
import type { Project } from '@/types'

/** Props of {@link ProjectHeader}. */
type ProjectHeaderProps = {
    /** The project shown on the page. */
    project: Project
}

/**
 * Top of the project page: back button, name and description, the edit and delete buttons (admins only),
 * and the "create a task" and AI buttons.
 *
 * @param props see {@link ProjectHeaderProps}
 * @returns the page header (a `<header>`)
 */
const ProjectHeader = ({project}: ProjectHeaderProps) => (
    <header className="flex flex-wrap items-start justify-between gap-6">
        <div className="flex items-start gap-4">
            <Link
                href="/projects"
                aria-label="Retour aux projets"
                className="flex size-14 shrink-0 items-center justify-center rounded-[10px] border border-neutral-grey-200 bg-neutral-white text-neutral-grey-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange"
            >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"
                     strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 8H2M7 3L2 8l5 5"/>
                </svg>
            </Link>
            <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-baseline gap-4">
                    <h1 className="font-heading text-2xl font-semibold text-neutral-grey-800">{project.name}</h1>
                    {project.userRole === 'ADMIN' &&
                        (
                            <>
                                <EditProjectModal project={project}/>
                                <DeleteProjectButton project={project}/>
                            </>
                        )}
                </div>
                {project.description && <p className="text-lg text-neutral-grey-500">{project.description}</p>}
            </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
            <CreateTaskModal project={project}/>
            <AiTasksButton projectId={project.id}/>
        </div>
    </header>
)

export default ProjectHeader
