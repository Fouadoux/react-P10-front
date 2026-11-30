import { redirect } from 'next/navigation'

/**
 * The app has no landing page: "/" sends the visitor to the dashboard
 * (the proxy sends visitors without a session to /login before this page even runs).
 *
 * @returns never renders anything: redirect() sends the visitor to /dashboard
 */
export default function Home() {
  redirect('/dashboard')
}
