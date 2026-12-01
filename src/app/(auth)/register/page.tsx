import Image from 'next/image'
import Logo from '@/components/ui/Logo'
import TextLink from '@/components/ui/TextLink'
import RegisterForm from '@/components/auth/RegisterForm'

/** Title of the browser tab for the registration page. */
export const metadata = { title: 'Inscription - Abricot' }

/**
 * The "Inscription" page (/register): logo, registration form and "Se connecter" link,
 * with a photo in the background on large screens.
 * Server component: static layout, only <RegisterForm/> runs in the browser.
 *
 * @returns the whole registration page (`<main>`)
 */
export default function RegisterPage() {
    return (
        <main className="relative flex min-h-screen">
            <section className="relative z-10 flex w-full shrink-0 flex-col items-center justify-between bg-neutral-grey-50 px-6 py-[55px] lg:w-140.5 lg:px-[140px]">
                <Logo />
                <div className="flex w-full flex-col items-center gap-7.5">
                    <h1 className="-mb-1 text-center font-heading text-[40px] font-bold text-brand-dark-orange">Inscription</h1>
                    <RegisterForm />
                </div>
                <p className="flex w-full items-center gap-2.5 text-sm text-black">
                    Déjà inscrit ?
                    <TextLink label="Se connecter" href="/login" />
                </p>
            </section>
            {/* The photo is the background of the whole page; the form section above covers its left part */}
            <div className="absolute inset-0 hidden lg:block">
                <Image src="/images/register-cover.png" alt="" fill sizes="(min-width: 1024px) 100vw, 1px" className="object-cover" priority />
            </div>
        </main>
    )
}
