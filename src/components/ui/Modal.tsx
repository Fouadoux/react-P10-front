'use client'

import { useCallback, useState, type ReactNode } from 'react'
import ModalDialog from '@/components/ui/ModalDialog'

/** Props of {@link Modal}. */
type ModalProps = {
    /** Text of the button that opens the modal */
    triggerLabel: string
    /** Heading shown at the top of the modal */
    title: string
    /** The content, given a function that closes the modal */
    children: (close: () => void) => ReactNode
    /** Tailwind classes of the button that opens the modal (default: the dark button) */
    triggerClassName?: string
}

/** Tailwind classes of the opening button when none are given: the dark button of the mockup. */
const defaultTriggerClassName = 'h-[50px] cursor-pointer rounded-[10px] bg-neutral-grey-800 px-[26px] text-base text-neutral-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange'

/**
 * A button and the modal window it opens. It owns the open/closed state and gives the content a way to close the window
 * (e.g. after a form is saved).
 * 'use client' because it holds the open/closed state.
 *
 * @param props see {@link ModalProps}
 * @returns the opening button and the window ({@link ModalDialog})
 */
const Modal = ({ triggerLabel, title, children, triggerClassName = defaultTriggerClassName }: ModalProps) => {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const close = useCallback(() => setIsOpen(false), [])

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className={triggerClassName}
            >
                {triggerLabel}
            </button>
            <ModalDialog isOpen={isOpen} onClose={close} title={title}>
                {children(close)}
            </ModalDialog>
        </>
    )
}

export default Modal
