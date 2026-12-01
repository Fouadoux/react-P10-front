'use client'

import { useActionState, useEffect, useState } from 'react'
import type { TaskFormState } from '@/app/actions/tasks'
import Button from '@/components/ui/Button'
import MultiSelectField from '@/components/ui/MultiSelectField'
import TextField from '@/components/ui/TextField'
import { isBlank } from '@/lib/forms/isBlank'
import { getTodayInputValue } from '@/lib/forms/today'
import { STATUS_CLASSES, STATUS_LABELS } from '@/lib/tasks/labels'
import { getDisplayName } from '@/lib/users/displayName'
import type { TaskStatus, UserSummary } from '@/types'

/** State of the form before the first submit: no error message, no success yet. */
const initialState: TaskFormState = { message: null, success: false }

/** The statuses offered in the form (a cancelled task makes no sense when creating or editing) */
const FORM_STATUSES: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE']

/** Values the form starts with: empty when creating a task, the task's own values when editing it */
export type TaskFormValues = {
    /** Title of the task. */
    title: string
    /** Description of the task. */
    description: string
    /** Format of the date input: "2026-11-10" */
    dueDate: string
    /** Ids of the people the task is assigned to. */
    assigneeIds: string[]
    /** Status checked in the status radio buttons. */
    status: TaskStatus
}

/** Starting values of the creation form: every field empty, status "À faire". */
const EMPTY_VALUES: TaskFormValues = { title: '', description: '', dueDate: '', assigneeIds: [], status: 'TODO' }

/** Props of {@link TaskForm}. */
type TaskFormProps = {
    /** The Server Action to run on submit (createTaskAction or updateTaskAction) */
    action: (previousState: TaskFormState, formData: FormData) => Promise<TaskFormState>
    /** The project the task belongs to, sent in a hidden input. */
    projectId: string
    /** Set only when editing: the task to update */
    taskId?: string
    /** The people the task can be assigned to: the members of the project */
    people: UserSummary[]
    /** Values the fields start with (empty fields when not given). */
    initialValues?: TaskFormValues
    /** Text of the submit button. */
    submitLabel: string
    /** Called once the action worked, so the modal can close */
    onSuccess: () => void
}

/**
 * Form shared by the "Créer une tâche" and "Modifier" modals: title, description, due date, assignees and status.
 * The submit button stays disabled until the title, description and due date are filled, and no due date in
 * the past can be picked (except the task's own date when it is already overdue).
 * Client component: it holds the typed values and the pending/error state.
 *
 * @param props see {@link TaskFormProps}
 * @returns the task form, with the error message of the action when it failed
 */
const TaskForm = ({ action, projectId, taskId, people, initialValues = EMPTY_VALUES, submitLabel, onSuccess }: TaskFormProps) => {
    const [state, formAction, isPending] = useActionState(action, initialState)
    const [title, setTitle] = useState<string>(initialValues.title)
    const [description, setDescription] = useState<string>(initialValues.description)
    const [dueDate, setDueDate] = useState<string>(initialValues.dueDate)
    // No date in the past can be picked. When editing a task already overdue, its own date stays valid so it can be saved untouched.
    const [today] = useState<string>(getTodayInputValue)
    const earliestDate = initialValues.dueDate && initialValues.dueDate < today ? initialValues.dueDate : today
    const [assigneeIds, setAssigneeIds] = useState<string[]>(initialValues.assigneeIds)
    // The mockup marks the required fields with * on the creation form only, not on the edit one
    const required = taskId ? '' : '*'
    // The fields marked with * must be filled. When editing, the fields start filled, so the button starts enabled.
    const canSubmit = !isBlank(title) && !isBlank(description) && !isBlank(dueDate)

    // Tell the modal to close when the Server Action reports a success
    useEffect(() => {
        if (state.success) onSuccess()
    }, [state.success, onSuccess])

    return (
        <form action={formAction} className="flex w-full flex-col items-start gap-6">
            <input type="hidden" name="projectId" value={projectId} />
            {taskId && <input type="hidden" name="taskId" value={taskId} />}
            <TextField label={`Titre${required}`} name="title" type="text" value={title} onChange={setTitle} mutedValue />
            <TextField label={`Description${required}`} name="description" type="text" value={description} onChange={setDescription} mutedValue />
            <TextField label={`Échéance${required}`} name="dueDate" type="date" value={dueDate} onChange={setDueDate} mutedValue min={earliestDate} />

            {/* Dropdown with checkboxes: it sends one hidden "assigneeIds" input per person, read by the action with formData.getAll('assigneeIds') */}
            <MultiSelectField
                label="Assigné à :"
                name="assigneeIds"
                options={people.map(person => ({ id: person.id, label: getDisplayName(person) }))}
                selectedIds={assigneeIds}
                onChange={setAssigneeIds}
                placeholder="Choisir un ou plusieurs collaborateurs"
            />

            {/* Radio buttons shown as the status badges of the mockup */}
            <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-sm text-black">Statut :</legend>
                <div className="flex flex-wrap gap-2">
                    {FORM_STATUSES.map(status => (
                        <label key={status} className="cursor-pointer">
                            <input type="radio" name="status" value={status} defaultChecked={status === initialValues.status} className="peer sr-only" />
                            <span className={`block rounded-full px-4 py-1 text-sm leading-[17px] peer-checked:ring-2 peer-checked:ring-current peer-focus-visible:ring-2 peer-focus-visible:ring-brand-dark-orange ${STATUS_CLASSES[status]}`}>
                                {STATUS_LABELS[status]}
                            </span>
                        </label>
                    ))}
                </div>
            </fieldset>

            {state.message && <p role="alert" className="text-red-500">{state.message}</p>}
            <Button label={submitLabel} type="submit" disabled={isPending || !canSubmit} widthClassName={taskId ? 'w-full sm:w-[244px]' : 'w-full sm:w-[181px]'} />
        </form>
    )
}

export default TaskForm
