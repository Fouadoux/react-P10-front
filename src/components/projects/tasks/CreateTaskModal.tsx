'use client'

import { createTaskAction } from '@/app/actions/tasks'
import TaskForm from '@/components/projects/tasks/TaskForm'
import Modal from '@/components/ui/Modal'
import { getProjectPeople } from '@/lib/projects/people'
import type { Project } from '@/types'

/** Props of {@link CreateTaskModal}. */
type CreateTaskModalProps = {
    /** The project the new task is added to (its members can be assigned). */
    project: Project
}

/**
 * "Créer une tâche" button of the project page and the modal it opens, with the empty task form.
 * The modal closes once the task is created.
 *
 * @param props see {@link CreateTaskModalProps}
 * @returns the button and its modal
 */
const CreateTaskModal = ({ project }: CreateTaskModalProps) => (
    <Modal triggerLabel="Créer une tâche" title="Créer une tâche">
        {close => (
            <TaskForm
                action={createTaskAction}
                projectId={project.id}
                people={getProjectPeople(project)}
                submitLabel="+ Ajouter une tâche"
                onSuccess={close}
            />
        )}
    </Modal>
)

export default CreateTaskModal
