'use client'

import { useActionState, useEffect, useState } from 'react'
import { createProjectAction, type CreateProjectState } from '@/app/actions/projects'
import Button from '@/components/ui/Button'
import TextField from '@/components/ui/TextField'
import { isBlank } from '@/lib/forms/isBlank'

/** State of the form before the first submit: no error message, no success yet. */
const initialState: CreateProjectState = { message: null, success: false }

/** Props of {@link CreateProjectForm}. */
type CreateProjectFormProps = {
    /** Called once the project is created, so the modal can close */
    onSuccess: () => void
}

/**
 * Form of the "Créer un projet" modal: title, description and contributors' emails (comma separated).
 * The button stays disabled until the title and description are filled; once the project is created,
 * the action redirects to its page.
 * Client component: it holds the typed values and the pending/error state.
 *
 * @param props see {@link CreateProjectFormProps}
 * @returns the project form, with the error message of the action when it failed
 */
const CreateProjectForm = ({ onSuccess }: CreateProjectFormProps) => {
    const [state, formAction, isPending] = useActionState(createProjectAction, initialState)
    // Controlled fields keep what the user typed even after a failed attempt
    const [name, setName] = useState<string>('')
    const [description, setDescription] = useState<string>('')
    const [contributors, setContributors] = useState<string>('')
    // The fields marked with * must be filled: computed from the typed values, no state of its own
    const canSubmit = !isBlank(name) && !isBlank(description)

    // Tell the modal to close when the Server Action reports a success
    useEffect(() => {
        if (state.success) onSuccess()
    }, [state.success, onSuccess])

    return (
        <form action={formAction} className="flex w-full flex-col items-start gap-6">
            <TextField label="Titre*" name="name" type="text" value={name} onChange={setName} mutedValue />
            <TextField label="Description*" name="description" type="text" value={description} onChange={setDescription} mutedValue />
            <TextField
                label="Contributeurs"
                name="contributors"
                type="text"
                placeholder="alice@example.com, bob@example.com"
                value={contributors}
                onChange={setContributors}
                mutedValue
            />
            {state.message && <p role="alert" className="text-red-500">{state.message}</p>}
            <Button label="Ajouter un projet" type="submit" disabled={isPending || !canSubmit} widthClassName="w-full sm:w-[181px]" />
        </form>
    )
}

export default CreateProjectForm
