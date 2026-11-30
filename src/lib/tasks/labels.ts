import type { TaskStatus } from '@/types'

/** French text shown in the status badge of each card (key = status sent by the backend). */
export const STATUS_LABELS: Record<TaskStatus, string> = {
    TODO: 'À faire',
    IN_PROGRESS: 'En cours',
    DONE: 'Terminée',
    CANCELLED: 'Annulée',
}

/** Tailwind classes (background and text color) of the status badge: one look per status, taken from the mockup colors. */
export const STATUS_CLASSES: Record<TaskStatus, string> = {
    TODO: 'bg-status-todo-bg text-status-todo-text',
    IN_PROGRESS: 'bg-status-progress-bg text-status-progress-text',
    DONE: 'bg-status-done-bg text-status-done-text',
    CANCELLED: 'bg-neutral-grey-50 text-neutral-grey-800',
}

/**
 * Formats a task due date for the card (e.g. "2026-03-09T00:00:00.000Z" -> "9 mars").
 *
 * @param dueDate the ISO date sent by the back, or null when the task has no due date
 * @returns       the text shown next to the calendar: day and month in French, or "Inconnue" when there is no due date
 *
 * @example
 * formatDueDate('2026-03-09T00:00:00.000Z') // '9 mars'
 * formatDueDate(null)                       // 'Inconnue'
 */
export const formatDueDate = (dueDate: string | null): string => {
    if (!dueDate) return 'Inconnue'
    return new Date(dueDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
}

/**
 * The date shown on a comment, with the year: "5 novembre 2026".
 *
 * @param createdAt the creation date of the comment, as an ISO string
 * @returns         day, month and year in French
 *
 * @example
 * formatCommentDate('2026-11-05T10:00:00.000Z') // '5 novembre 2026'
 */
export const formatCommentDate = (createdAt: string): string =>
    new Date(createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
