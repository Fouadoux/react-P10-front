import { isBlank } from '@/lib/forms/isBlank'
import type { TaskStatus } from '@/types'

/**
 * The statuses the AI may give to a task (a cancelled task makes no sense for a new one):
 * 'TODO' = À faire, 'IN_PROGRESS' = En cours, 'DONE' = Terminée.
 */
export type GeneratedTaskStatus = Extract<TaskStatus, 'TODO' | 'IN_PROGRESS' | 'DONE'>

/** A task as proposed by the AI: the same fields as the "Créer une tâche" form (no assignees, no priority). */
export type GeneratedTask = {
    /** Title of the task (at most MAX_TITLE_LENGTH characters once cleaned). */
    title: string
    /** Description of the task (at most MAX_DESCRIPTION_LENGTH characters once cleaned, may be ''). */
    description: string
    /** "2026-11-10" (format of the date input), or '' when the AI found no deadline: the user fills it in the review list. */
    dueDate: string
    /** Status of the task, 'TODO' unless the request says the work is started or finished. */
    status: GeneratedTaskStatus
}

/** A task of the review list. The id only identifies it in the interface (React key, edit, delete). */
export type DraftTask = GeneratedTask & { id: string }

/** Max number of tasks kept from one AI answer (the others are dropped). */
export const MAX_TASKS = 8
/** Max length of a generated task title (longer titles are cut). */
export const MAX_TITLE_LENGTH = 80
/** Max length of a generated task description (longer descriptions are cut). */
export const MAX_DESCRIPTION_LENGTH = 280
/** Max length of the AI's notice to the user (a longer notice is cut). */
export const MAX_NOTICE_LENGTH = 160

/** The values a GeneratedTaskStatus can take, used by the JSON Schema and by isStatus. */
const STATUSES: GeneratedTaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE']
/** Shape of a date input value: "YYYY-MM-DD" (the date itself is checked by isValidDate). */
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/**
 * JSON Schema sent to the AI provider (structured output). It is kept minimal on purpose: the length limits are written in
 * the prompt and enforced by parseGeneratedTasks, because the keywords accepted in strict mode are not all documented.
 */
export const GENERATED_TASKS_SCHEMA = {
    type: 'object',
    additionalProperties: false,
    required: ['tasks', 'notice'],
    properties: {
        tasks: {
            type: 'array',
            items: {
                type: 'object',
                additionalProperties: false,
                required: ['title', 'description', 'dueDate', 'status'],
                properties: {
                    title: { type: 'string' },
                    description: { type: 'string' },
                    dueDate: { type: 'string' },
                    status: { type: 'string', enum: STATUSES },
                },
            },
        },
        notice: { type: 'string' },
    },
} as const

/**
 * Tells whether a value is a plain object (not null, not an array), so its fields can be read.
 *
 * @param value any parsed JSON value
 * @returns     true for an object like { title: '...' }, false for null, arrays, strings, numbers...
 */
const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value)

/**
 * The text if `value` is a string (trimmed, cut at `maxLength`), otherwise ''.
 *
 * @param value     any parsed JSON value
 * @param maxLength max number of characters kept
 * @returns         the cleaned text, or '' when `value` is not a string
 *
 * @example
 * cleanText('  Write the tests  ', 5) // 'Write'
 * cleanText(42, 80)                   // ''
 */
const cleanText = (value: unknown, maxLength: number): string =>
    typeof value === 'string' ? value.trim().slice(0, maxLength) : ''

/**
 * Tells whether a value is one of the statuses the AI may give ('TODO', 'IN_PROGRESS' or 'DONE').
 *
 * @param value any parsed JSON value
 * @returns     true when it is an allowed status ('CANCELLED' is not)
 */
const isStatus = (value: unknown): value is GeneratedTaskStatus =>
    typeof value === 'string' && STATUSES.some(status => status === value)

/**
 * Tells whether a text is a "YYYY-MM-DD" date that JavaScript can read.
 *
 * @param value the text to check
 * @returns     true for "2026-11-10", false for "10/11/2026", "" or "2026-13-45"
 */
const isValidDate = (value: string): boolean => DATE_PATTERN.test(value) && !Number.isNaN(Date.parse(value))

/** What parseGeneratedTasks returns: the cleaned answer of the AI. */
export type ParsedGeneration = {
    /** The valid tasks (at most MAX_TASKS), possibly none. */
    tasks: GeneratedTask[]
    /** Message of the AI to the user (e.g. why no task was produced), '' when everything is fine. */
    notice: string
}

/**
 * Checks what the AI answered. A model can break its own schema (too long text, date in the past...),
 * so nothing it says is trusted: every field is checked and cleaned here.
 * Only the first MAX_TASKS tasks are read; a task that is not an object or has a blank title is skipped,
 * texts are trimmed and cut, an unknown status becomes 'TODO'.
 *
 * @param raw   the JSON the AI returned, already parsed (any shape)
 * @param today today's date as "YYYY-MM-DD": an earlier deadline is dropped
 * @returns     the cleaned tasks and notice, or null when the answer does not have the expected shape at all
 */
export const parseGeneratedTasks = (raw: unknown, today: string): ParsedGeneration | null => {
    if (!isRecord(raw) || !Array.isArray(raw.tasks)) return null

    const tasks: GeneratedTask[] = []
    for (const item of raw.tasks.slice(0, MAX_TASKS)) {
        if (!isRecord(item)) continue
        const title = cleanText(item.title, MAX_TITLE_LENGTH)
        if (isBlank(title)) continue
        const dueDate = cleanText(item.dueDate, 10)
        tasks.push({
            title,
            description: cleanText(item.description, MAX_DESCRIPTION_LENGTH),
            // ISO dates compare like text: a deadline before today (or an invalid one) becomes "no deadline"
            dueDate: isValidDate(dueDate) && dueDate >= today ? dueDate : '',
            status: isStatus(item.status) ? item.status : 'TODO',
        })
    }
    return { tasks, notice: cleanText(raw.notice, MAX_NOTICE_LENGTH) }
}

/**
 * Checks the tasks sent back by the review list before they are created in the project.
 * Stricter than parseGeneratedTasks: title, description and due date are all required, like in the task form.
 * The list must hold 1 to 50 tasks; title and description are trimmed and cut at 255 and 2000 characters.
 *
 * @param raw the parsed JSON sent by the browser (any shape: it comes from the user, not from the AI)
 * @returns   the tasks, or null if one of them is incomplete or malformed
 */
export const parseDraftTasks = (raw: unknown): DraftTask[] | null => {
    if (!Array.isArray(raw) || raw.length === 0 || raw.length > 50) return null

    const tasks: DraftTask[] = []
    for (const item of raw) {
        if (!isRecord(item) || typeof item.id !== 'string') return null
        const title = cleanText(item.title, 255)
        const description = cleanText(item.description, 2000)
        const dueDate = cleanText(item.dueDate, 10)
        if (isBlank(title) || isBlank(description) || !isValidDate(dueDate) || !isStatus(item.status)) return null
        tasks.push({ id: item.id, title, description, dueDate, status: item.status })
    }
    return tasks
}
