import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/types'
import { getInitials } from '@/lib/users/initials'

/** Props of {@link ProjectCard}. */
type ProjectCardProps = {
    /** The project to show, as returned by GET /projects. */
    project: Project;
    /** How many of the project's tasks are done, as computed by getProjectProgress. */
    progress: { done: number; total: number; percent: number }
}

/**
 * A project of the "Mes projets" page: name, description, progress bar and team.
 * Sizes come from the mockup: 380x351 card, 34px/30px padding, blocks spaced by 56px.
 * The whole card links to the project page.
 *
 * @param props see {@link ProjectCardProps}
 * @returns the project card (an `<article>`)
 */
const ProjectCard = ({ project, progress }: ProjectCardProps) => {
    // The owner is shown first with a "Propriétaire" tag; the other members follow
    const otherMembers = project.members.filter(member => member.userId !== project.ownerId)

    return (
        <article className="relative flex flex-col justify-between gap-6 rounded-[10px] border border-neutral-grey-200 bg-neutral-white px-6 py-6 md:min-h-[351px] md:px-[34px] md:py-[30px]">
            <div className="flex flex-col gap-2">
                <h2 className="font-heading text-lg font-semibold leading-[1.25] text-neutral-grey-800">
                    {/* Stretched link: the whole card is clickable, but only the title is read as a link */}
                    <Link
                        href={`/projects/${project.id}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand-dark-orange"
                    >
                        {project.name}
                    </Link>
                </h2>
                {project.description && <p className="line-clamp-2 text-sm leading-[17px] text-neutral-grey-500">{project.description}</p>}
            </div>

            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between text-xs leading-[15px] text-neutral-grey-500">
                    <span>Progression</span>
                    <span className="text-neutral-grey-950">{progress.percent}%</span>
                </div>
                <div className="flex flex-col gap-2">
                    <div
                        role="progressbar"
                        aria-label="Progression du projet"
                        aria-valuenow={progress.percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-[7px] w-full overflow-hidden rounded-full bg-neutral-grey-200"
                    >
                        <div className="h-full rounded-full bg-brand-dark-orange" style={{ width: `${progress.percent}%` }} />
                    </div>
                    <p className="text-[10px] leading-3 text-neutral-grey-500">
                        {progress.done}/{progress.total} tâches terminées
                    </p>
                </div>
            </div>

            <div className="flex flex-col gap-[15px]">
                <p className="flex items-center gap-1.5 text-[10px] leading-3 text-neutral-grey-500">
                    <Image src="/icons/icon-team-grey.svg" alt="" width={12} height={11} />
                    Équipe ({otherMembers.length + 1})
                </p>
                <ul className="flex flex-wrap items-center gap-1">
                    <li className="flex items-center gap-[5px]">
                        <span className="flex size-[27px] items-center justify-center rounded-full bg-brand-light-orange text-[10px] text-neutral-grey-950">
                            {getInitials(project.owner)}
                        </span>
                        <span className="rounded-full bg-brand-light-orange px-4 py-1 text-sm leading-[17px] text-brand-orange-text">Propriétaire</span>
                    </li>
                    {otherMembers.map(member => (
                        <li
                            key={member.id}
                            className="-ml-2 flex size-[27px] items-center justify-center rounded-full bg-neutral-grey-200 text-[10px] text-neutral-grey-800 ring-2 ring-neutral-white first:ml-0"
                        >
                            {getInitials(member.user)}
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    )
}

export default ProjectCard
