/**
 * Today's date in the format of an <input type="date"> ("2026-11-30"), in the user's time zone.
 * (toISOString() would give the UTC date, which is yesterday's date after midnight in some time zones.)
 *
 * @returns today's date as "YYYY-MM-DD", month and day always on two digits
 *
 * @example
 * // On March 9, 2026 at 00:30 in Paris (still March 8 in UTC):
 * getTodayInputValue() // '2026-03-09'
 */
export const getTodayInputValue = (): string => {
    const today = new Date()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')
    return `${today.getFullYear()}-${month}-${day}`
}
