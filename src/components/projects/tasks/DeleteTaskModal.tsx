'use client'

import { useActionState, useEffect } from 'react'
import { deleteTaskAction, type TaskFormState } from '@/app/actions/tasks'
import Button from '@/components/ui/Button'
import ModalDialog from '@/components/ui/ModalDialog'
import type { ProjectTask } from '@/types'

/** State of the form before the first submit: no error message, no success yet. */
const initialState: TaskFormState = { message: null, success: false }

/** Props of {@link DeleteTaskForm}. */
type DeleteTaskFormProps = {
    /** The task to delete (its title is quoted in the warning). */
    task: ProjectTask
    /** Closes the modal: called by "Annuler" and once the task is deleted. */
    onClose: () => void
}

/**
 * The confirmation itself: the warning text with the task's title, "Annuler" and "Supprimer".
 * It is a separate component so that its state starts fresh every time the modal opens.
 *
 * @param props see {@link DeleteTaskFormProps}
 * @returns the confirmation form, with the error message of the action when it failed
 */
const DeleteTaskForm = ({ task, onClose }: DeleteTaskFormProps) => {
    const [state, formAction, isPending] = useActionState(deleteTaskAction, initialState)

    useEffect(() => {
        if (state.success) onClose()
    }, [state.success, onClose])

    return (
        <form action={formAction} className="flex flex-col items-start gap-6">
            <input type="hidden" name="projectId" value={task.projectId} />
            <input type="hidden" name="taskId" value={task.id} />
            <p className="text-base text-neutral-grey-950">
                Voulez-vous vraiment supprimer la tâche « {task.title} » ? Cette action est définitive.
            </p>
            {state.message && <p role="alert" className="text-red-500">{state.message}</p>}
            <div className="flex flex-wrap gap-4">
                <Button label="Annuler" onClick={onClose} />
                <Button label="Supprimer" type="submit" disabled={isPending} />
            </div>
        </form>
    )
}

/** Props of {@link DeleteTaskModal}. */
type DeleteTaskModalProps = {
    /** The task to delete. */
    task: ProjectTask
    /** True while the modal is shown. */
    isOpen: boolean
    /** Closes the modal. */
    onClose: () => void
}

/**
 * "Supprimer" confirmation modal of a task
 *
 * @param props see {@link DeleteTaskModalProps}
 * @returns the modal, with the confirmation form inside
 */
const DeleteTaskModal = ({ task, isOpen, onClose }: DeleteTaskModalProps) => (
    <ModalDialog isOpen={isOpen} onClose={onClose} title="Supprimer la tâche">
        <DeleteTaskForm task={task} onClose={onClose} />
    </ModalDialog>
)

export default DeleteTaskModal
