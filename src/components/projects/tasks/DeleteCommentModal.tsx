'use client'

import { useActionState, useEffect } from 'react'
import { deleteCommentAction } from '@/app/actions/comments'
import type { TaskFormState } from '@/app/actions/tasks'
import Button from '@/components/ui/Button'
import ModalDialog from '@/components/ui/ModalDialog'

/** State of the form before the first submit: no error message, no success yet. */
const initialState: TaskFormState = { message: null, success: false }

/** Props of {@link DeleteCommentForm}. */
type DeleteCommentFormProps = {
    /** The project of the task, sent in a hidden input. */
    projectId: string
    /** The task the comment belongs to, sent in a hidden input. */
    taskId: string
    /** The comment to delete, sent in a hidden input. */
    commentId: string
    /** Closes the modal: called by "Annuler" and once the comment is deleted. */
    onClose: () => void
}

/**
 * The confirmation itself: the warning text, "Annuler" and "Supprimer".
 * It is a separate component so that its state starts fresh every time the modal opens.
 *
 * @param props see {@link DeleteCommentFormProps}
 * @returns the confirmation form, with the error message of the action when it failed
 */
const DeleteCommentForm = ({ projectId, taskId, commentId, onClose }: DeleteCommentFormProps) => {
    const [state, formAction, isPending] = useActionState(deleteCommentAction, initialState)

    useEffect(() => {
        if (state.success) onClose()
    }, [state.success, onClose])

    return (
        <form action={formAction} className="flex flex-col items-start gap-6">
            <input type="hidden" name="projectId" value={projectId} />
            <input type="hidden" name="taskId" value={taskId} />
            <input type="hidden" name="commentId" value={commentId} />
            <p className="text-base text-neutral-grey-950">Voulez-vous vraiment supprimer ce commentaire ? Cette action est définitive.</p>
            {state.message && <p role="alert" className="text-red-500">{state.message}</p>}
            <div className="flex flex-wrap gap-4">
                <Button label="Annuler" onClick={onClose} />
                <Button label="Supprimer" type="submit" disabled={isPending} />
            </div>
        </form>
    )
}

/** Props of {@link DeleteCommentModal}. */
type DeleteCommentModalProps = {
    /** The project of the task. */
    projectId: string
    /** The task the comment belongs to. */
    taskId: string
    /** The comment to delete. */
    commentId: string
    /** True while the modal is shown. */
    isOpen: boolean
    /** Closes the modal. */
    onClose: () => void
}

/**
 * "Supprimer" confirmation modal of a comment
 *
 * @param props see {@link DeleteCommentModalProps}
 * @returns the modal, with the confirmation form inside
 */
const DeleteCommentModal = ({ projectId, taskId, commentId, isOpen, onClose }: DeleteCommentModalProps) => (
    <ModalDialog isOpen={isOpen} onClose={onClose} title="Supprimer le commentaire">
        <DeleteCommentForm projectId={projectId} taskId={taskId} commentId={commentId} onClose={onClose} />
    </ModalDialog>
)

export default DeleteCommentModal
