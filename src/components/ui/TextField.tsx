'use client'

// 'use client' is required: the <input> has an onChange handler, and event handlers
// only exist in the browser (a server component cannot attach them).
type TextFieldProps = {
  label: string
  name: string
  type: 'text' | 'email' | 'password' | 'date'
  value: string
  onChange: (value: string) => void
  autoComplete?: 'off' | 'email' | 'current-password' | 'new-password' | 'given-name' | 'family-name'
  placeholder?: string
  // The mockup writes the values of the forms in small grey text (12px, grey-500) instead of the 16px default
  mutedValue?: boolean
  // Earliest date accepted (type="date" only), format "2026-11-30"
  min?: string
}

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
