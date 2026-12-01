'use client'

import AddContributorForm from '@/components/projects/contributors/AddContributorForm'
import RemoveContributorForm from '@/components/projects/contributors/RemoveContributorForm'
import { getDisplayName } from '@/lib/users/displayName'
import type { Project } from '@/types'

/** Props of {@link ContributorsEditor}. */
type ContributorsEditorProps = {
    /** The project being edited. */
    project: Project
}

/**
 * "Contributeurs" section of the "Modifier un projet" modal: who is in the project (with a "Retirer"
 * button for everyone but the owner) and a field to add someone by email
 *
 * @param props see {@link ContributorsEditorProps}
 * @returns the contributors section (a `<section>`)
 */
const ContributorsEditor = ({ project }: ContributorsEditorProps) => {
    const otherMembers = project.members.filter(member => member.userId !== project.ownerId)

    return (
        <section aria-label="Contributeurs" className="flex w-full flex-col gap-4">
            <h3 className="text-sm text-black">Contributeurs</h3>
            <ul className="flex flex-col gap-3">
                <li className="flex items-center justify-between gap-4 text-sm text-neutral-grey-950">
                    <span>{getDisplayName(project.owner)}</span>
                    <span className="rounded-full bg-brand-light-orange px-4 py-1 text-sm leading-[17px] text-brand-orange-text">Propriétaire</span>
                </li>
                {otherMembers.map(member => (
                    <li key={member.id} className="flex items-start justify-between gap-4 text-sm text-neutral-grey-950">
                        <span>{getDisplayName(member.user)}</span>
                        <RemoveContributorForm
                            projectId={project.id}
                            userId={member.userId}
                            displayName={getDisplayName(member.user)}
                        />
                    </li>
                ))}
            </ul>
            <AddContributorForm projectId={project.id} />
        </section>
    )
}

export default ContributorsEditor
