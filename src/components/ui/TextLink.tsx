import Link from 'next/link'

/** Props of {@link TextLink}. */
type TextLinkProps = {
  /** Text of the link */
  label: string
  /** Page the link opens */
  href: string
}

/**
 * Small orange underlined link (e.g. between the login and sign-up pages).
 * next/link navigates without a full page reload; `href` is required (an <a> without it is not a link)
 *
 * @param props see {@link TextLinkProps}
 * @returns the link
 */
const TextLink = ({ label, href }: TextLinkProps) => (
  <Link href={href} className="text-sm text-brand-dark-orange underline">{label}</Link>
)

export default TextLink
