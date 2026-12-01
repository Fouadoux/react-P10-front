import type { Project } from '@/types'
import { getInitials } from '@/lib/users/initials'
import { getDisplayName } from '@/lib/users/displayName'

/** Props of {@link ProjectContributors}. */
type ProjectContributorsProps = {
    /** The project whose owner and members are listed. */
    project: Project
}

/**
 * Grey bar under the header: "Contributeurs, 3 personnes" and one chip per person (the owner first,
 * with a "Propriétaire" tag).
 *
 * @param props see {@link ProjectContributorsProps}
 * @returns the contributors bar (a `<section>`)
 */
const ProjectContributors = ({ project }: ProjectContributorsProps) => {
    const otherMembers = project.members.filter(member => member.userId !== project.ownerId)
    const peopleCount = otherMembers.length + 1

    return (
        <section aria-label="Contributeurs" className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] bg-neutral-grey-200/60 px-5 py-5 md:px-[40px]">
            <h2 className="flex items-baseline gap-2 font-heading text-lg font-semibold text-neutral-grey-800">
                Contributeurs
                <span className="font-body text-base font-normal text-neutral-grey-500">{peopleCount} {peopleCount > 1 ? 'personnes' : 'personne'}</span>
            </h2>
            <ul className="flex flex-wrap items-center gap-3">
                <li className="flex items-center gap-2">
                    <span className="flex size-[27px] items-center justify-center rounded-full bg-brand-light-orange text-[10px] text-neutral-grey-950">
                        {getInitials(project.owner)}
                    </span>
                    <span className="rounded-full bg-brand-light-orange px-4 py-1 text-sm leading-[17px] text-brand-orange-text">Propriétaire</span>
                </li>
                {otherMembers.map(member => (
                    <li key={member.id} className="flex items-center gap-2">
                        <span className="flex size-[27px] items-center justify-center rounded-full bg-neutral-grey-200 text-[10px] text-neutral-grey-800">
                            {getInitials(member.user)}
                        </span>
                        <span className="rounded-full bg-neutral-grey-200 px-4 py-1 text-sm leading-[17px] text-neutral-grey-500">
                            {getDisplayName(member.user)}
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ProjectContributors
