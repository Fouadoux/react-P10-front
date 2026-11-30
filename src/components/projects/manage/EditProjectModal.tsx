'use client'

import ContributorsEditor from '@/components/projects/contributors/ContributorsEditor'
import EditProjectForm from '@/components/projects/manage/EditProjectForm'
import Modal from '@/components/ui/Modal'
import type { Project } from '@/types'

/** Props of {@link EditProjectModal}. */
type EditProjectModalProps = {
    /** The project to edit. */
    project: Project
}

/** The "Modifier" link looks like the mockup: small orange underlined text next to the project name */
const triggerClassName = 'cursor-pointer text-sm text-brand-dark-orange underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange'

/**
 * "Modifier" link of the project page and the modal it opens: the project form with the contributors editor inside.
 * 'use client' for the same reason as CreateProjectModal: it gives a function to Modal.
 *
 * @param props see {@link EditProjectModalProps}
 * @returns the "Modifier" link and its modal
 */
const EditProjectModal = ({ project }: EditProjectModalProps) => (
    <Modal triggerLabel="Modifier" title="Modifier un projet" triggerClassName={triggerClassName}>
        {close => (
            <EditProjectForm project={project} onSuccess={close}>
                <ContributorsEditor project={project} />
            </EditProjectForm>
        )}
    </Modal>
)

export default EditProjectModal
