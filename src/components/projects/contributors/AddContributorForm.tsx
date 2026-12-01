'use client'

import { useActionState, useState } from 'react'
import { addContributorAction, type CreateProjectState } from '@/app/actions/projects'
import TextField from '@/components/ui/TextField'

/** State of the form before the first submit: no error message, no success yet. */
const initialState: CreateProjectState = { message: null, success: false }

/** Props of {@link AddContributorForm}. */
type AddContributorFormProps = {
    /** The project the person is added to, sent in a hidden input. */
    projectId: string
}

/**
 * Email field and "Ajouter" button: adds one person to the project.
 * Client component: it holds the typed email and the pending/error state.
 *
 * @param props see {@link AddContributorFormProps}
 * @returns the add form, with the error message of the action when it failed
 */
const AddContributorForm = ({ projectId }: AddContributorFormProps) => {
    const [email, setEmail] = useState<string>('')

    /** Empty the field once the person is added (kept after a failure, so the user can fix a typo) */
    const addAndClear = async (previousState: CreateProjectState, formData: FormData): Promise<CreateProjectState> => {
        const result = await addContributorAction(previousState, formData)
        if (result.success) setEmail('')
        return result
    }
    const [state, formAction, isPending] = useActionState(addAndClear, initialState)

    return (
        <form action={formAction} className="flex w-full flex-col gap-3">
            <input type="hidden" name="projectId" value={projectId} />
            <TextField
                label="Ajouter un contributeur"
                name="email"
                type="email"
                placeholder="alice@example.com"
                autoComplete="off"
                value={email}
                onChange={setEmail}
            />
            {state.message && <p role="alert" className="text-red-500">{state.message}</p>}
            <button
                type="submit"
                disabled={isPending}
                className="h-[40px] w-fit cursor-pointer rounded-[10px] border border-neutral-grey-800 px-6 text-sm text-neutral-grey-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange disabled:cursor-not-allowed disabled:opacity-50"
            >
                Ajouter
            </button>
        </form>
    )
}

export default AddContributorForm
