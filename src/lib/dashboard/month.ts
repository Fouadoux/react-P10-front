/**
 * The month shown by the Kanban, stored in the URL as "YYYY-MM": /dashboard?view=kanban&month=2026-11.
 * Without `month` (or with a wrong one) the Kanban shows the current month, as the spec asks.
 */

/**
 * Turns the `month` value found in the URL into the first day of that month.
 *
 * @param rawMonth what the URL contains after "&month=" (any text, or undefined when absent)
 * @param today    the current date, used when rawMonth is absent or not a valid month
 * @returns        a Date on the 1st of the month to show, at midnight local time
 *
 * @example
 * getShownMonth('2026-11', today)   // 1 November 2026
 * getShownMonth('2027-01', today)   // 1 January 2027
 * getShownMonth(undefined, today)   // 1st of today's month
 * getShownMonth('2026-13', today)   // 1st of today's month (no 13th month)
 * getShownMonth('bonjour', today)   // 1st of today's month
 */
export const getShownMonth = (rawMonth: string | undefined, today: Date): Date => {
    const fallBack = addMonths(today, 0)
    if (!rawMonth) {
        return fallBack
    }
    const parts = rawMonth.split('-')
    const year = Number(parts[0])
    const month = Number(parts[1])
    // Any one of these is enough to refuse the value: a month only goes from 1 to 12
    if (!Number.isInteger(year) || !Number.isInteger(month) || month > 12 || month < 1) {
        return fallBack
    }
    // In new Date the months start at 0: "11" (November) becomes 10
    return new Date(year, month - 1, 1)
}

/**
 * Writes a month in the URL format.
 *
 * @param month any date of the month
 * @returns     the month as "YYYY-MM"
 *
 * @example
 * toMonthParam(new Date(2026, 10, 1)) // '2026-11'
 */
export const toMonthParam = (month: Date): string =>
    `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`

/**
 * Moves a month forward or backward. The Date constructor handles the change of year by itself
 * (month 12 of 2026 is January 2027, month -1 is December of the year before).
 *
 * @param month any date of the starting month
 * @param delta number of months to move: -1 for the previous month, 1 for the next one
 * @returns     the 1st of the new month
 *
 * @example
 * addMonths(new Date(2026, 11, 1), 1)  // 1 January 2027
 * addMonths(new Date(2026, 0, 1), -1)  // 1 December 2025
 */
export const addMonths = (month: Date, delta: number): Date => new Date(month.getFullYear(), month.getMonth() + delta, 1)

/**
 * Tells whether two dates are in the same month of the same year.
 *
 * @param a first date
 * @param b second date
 * @returns true when both dates share the month and the year
 */
export const isSameMonth = (a: Date, b: Date): boolean => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
