'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '@/components/ui/Logo'
import { logoutAction } from '@/app/actions/auth'

/**
 * Tailwind classes taken from the mockup: shared shape + one look per state.
 * This one is the shape shared by every navigation tab (size, corners, text).
 */
const itemBaseClass = 'flex size-12 items-center justify-center gap-4 whitespace-nowrap rounded-[10px] text-base md:size-auto md:px-4 md:py-3 lg:w-62 lg:py-[27px]'
/** Look of the tab of the current page: black background, white text. */
const itemActiveClass = 'bg-neutral-grey-950 text-neutral-white'
/** Look of the other tabs: white background, orange text. */
const itemInactiveClass = 'bg-neutral-white text-brand-dark-orange'

/** Props of {@link NavItem}. */
type NavItemProps = {
    /** Page the tab opens; also used to know whether the tab is active */
    href: string
    /** Text of the tab */
    label: string
    /** Path of the icon shown while the tab is not active, in /public */
    icon: string
    /** Path of the icon shown while the tab is active, in /public */
    activeIcon: string
}

/**
 * A tab of the top navigation ("Tableau de bord", "Projets"): highlighted on its page and on the pages below it.
 *
 * @param props see {@link NavItemProps}
 * @returns the tab, as a link
 */
const NavItem = ({ href, label, icon, activeIcon }: NavItemProps) => {
    const pathname = usePathname()
    // "/projects/42" must keep the "Projets" tab highlighted too
    const isActive = pathname === href || pathname.startsWith(`${href}/`)

    return (
        <Link
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={`${itemBaseClass} ${isActive ? itemActiveClass : itemInactiveClass}`}
        >
            <Image src={isActive ? activeIcon : icon} alt="" width={24} height={24} className="size-6" />
            {/* Below 768px only the icon is shown: the label stays for screen readers (it names the link) */}
            <span className="sr-only md:not-sr-only">{label}</span>
        </Link>
    )
}

/** Props of {@link Menu}. */
type MenuProps = {
    /** Letters shown in the avatar circle (see getInitials) */
    initials: string
}

/**
 * Top bar of the logged-in pages: logo, the "Tableau de bord" and "Projets" tabs, and the avatar button
 * that opens a small menu with "Mon compte" and "Se déconnecter".
 * 'use client' because it reads the current URL and holds the open/closed state of the account menu.
 *
 * @param props see {@link MenuProps}
 * @returns the page `<header>`
 */
const Menu = ({ initials }: MenuProps) => {
    const [open, setOpen] = useState<boolean>(false)
    // On "Mon compte" the avatar is filled in orange, like in the mockup
    const isAccountPage = usePathname() === '/account'

    return (
        <header className="flex h-[72px] items-center justify-between gap-3 bg-neutral-white px-4 py-2 md:px-10 lg:h-[94px] lg:px-[100px] shadow-[0px_4px_12px_1px_rgba(0,0,0,0.02)]">
            <Logo className="h-auto w-[90px] shrink-0 md:w-[120px] lg:h-[18.7px] lg:w-[147px]" />
            <nav className="flex items-start gap-2 lg:gap-4">
                <NavItem
                    href="/dashboard"
                    label="Tableau de bord"
                    icon="/icons/icon-dashboard-orange.svg"
                    activeIcon="/icons/icon-dashboard-white.svg"
                />
                {/* The mockup has no "active" variant of the folder icon yet: same icon for both states */}
                <NavItem
                    href="/projects"
                    label="Projets"
                    icon="/icons/icon-folder-orange.svg"
                    activeIcon="/icons/icon-folder-orange.svg"
                />
            </nav>
            <div className="relative">
                <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={open}
                    // The name starts with the visible initials (WCAG 2.5.3: the visible text must be part of the accessible name)
                    aria-label={`${initials}, menu du compte`}
                    onClick={() => setOpen(prev => !prev)}
                    className={`flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-sm uppercase tracking-[0.28px] lg:size-16.25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark-orange ${isAccountPage ? 'bg-brand-dark-orange text-neutral-white' : 'bg-brand-light-orange text-neutral-grey-950'}`}
                >
                    {initials}
                </button>
                {open && (
                    <div role="menu" className="absolute right-0 top-full z-10 mt-2 w-48 rounded-[10px] border border-neutral-grey-200 bg-neutral-white py-2 shadow-[0px_4px_12px_1px_rgba(0,0,0,0.08)]">
                        <Link
                            href="/account"
                            role="menuitem"
                            onClick={() => setOpen(false)}
                            className="block w-full px-4 py-2 text-left text-base text-neutral-grey-950 hover:bg-neutral-grey-50 focus-visible:bg-neutral-grey-50 focus-visible:outline-none"
                        >
                            Mon compte
                        </Link>
                        {/* A form calling a Server Action: works even before the page is hydrated */}
                        <form action={logoutAction}>
                            <button
                                type="submit"
                                role="menuitem"
                                className="w-full cursor-pointer px-4 py-2 text-left text-base text-neutral-grey-950 hover:bg-neutral-grey-50 focus-visible:bg-neutral-grey-50 focus-visible:outline-none"
                            >
                                Se déconnecter
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Menu
