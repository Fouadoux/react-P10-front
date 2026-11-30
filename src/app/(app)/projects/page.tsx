import { Suspense } from 'react'
import CreateProjectModal from '@/components/projects/manage/CreateProjectModal'
import ProjectsList from '@/components/projects/ProjectsList'

/** Title of the browser tab for the projects page. */
export const metadata = { title: 'Projets - Abricot' }

/**
 * The "Mes projets" page (/projects): title, "Créer un projet" button, then the user's projects,
 * shown with a loading text while they are read from the backend.
 *
 * @returns the projects page content (inside the logged-in layout)
 */
export default function ProjectsPage() {
    return (
        <div className="flex flex-col gap-8 px-4 pb-12 pt-8 md:px-10 lg:gap-10 lg:px-[137px] lg:pt-[76px]">
            <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="flex flex-col gap-3">
                    <h1 className="font-heading text-2xl font-semibold text-neutral-grey-800">Mes projets</h1>
                    <p className="text-lg text-black">Gérez vos projets</p>
                </div>
                <CreateProjectModal />
            </div>
            {/* The projects come from the backend (request-time read): streamed behind a Suspense */}
            <Suspense fallback={<p role="status" className="text-neutral-grey-800">Chargement de vos projets…</p>}>
                <ProjectsList />
            </Suspense>
        </div>
    )
}
