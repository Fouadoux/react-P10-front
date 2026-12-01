'use client'

// 'use client' is required: the <input> has an onChange handler, and event handlers
// only exist in the browser (a server component cannot attach them).
/** Props of {@link TextField}. */
type TextFieldProps = {
  /** Text shown above the input */
  label: string
  /** Name of the value in the submitted form data */
  name: string
  /** Kind of input: plain text, email, password (hidden characters) or date (date picker) */
  type: 'text' | 'email' | 'password' | 'date'
  /** Text currently in the input (the parent owns it) */
  value: string
  /** Called with the new text each time the user types */
  onChange: (value: string) => void
  /** Hint for the browser's autofill ('off' turns it off) */
  autoComplete?: 'off' | 'email' | 'current-password' | 'new-password' | 'given-name' | 'family-name'
  /** Grey hint shown while the input is empty */
  placeholder?: string
  /** The mockup writes the values of the forms in small grey text (12px, grey-500) instead of the 16px default */
  mutedValue?: boolean
  /** Earliest date accepted (type="date" only), format "2026-11-30" */
  min?: string
}

/**
 * A labelled input used by every form of the app (login, sign-up, account, projects, tasks...), controlled by the parent.
 *
 * @param props see {@link TextFieldProps}
 * @returns the `<label>` wrapping its text and the `<input>`
 */
const TextField = ({ label, name, type, value, onChange, autoComplete, placeholder, mutedValue, min }: TextFieldProps) => (
  // The input is inside the label: the browser links them on its own (no htmlFor/id needed)
  <label className="flex w-full flex-col gap-[5px] text-sm text-black">
    {label}
    <input
      name={name}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      autoComplete={autoComplete}
      placeholder={placeholder}
      min={min}
      className={`h-[53px] w-full rounded-[4px] border border-neutral-grey-200 bg-neutral-white px-[17px] focus:border-brand-dark-orange focus:outline-none focus:ring-1 focus:ring-brand-dark-orange ${mutedValue ? 'text-xs text-neutral-grey-500' : ''}`}
    />
  </label>
)

export default TextField
