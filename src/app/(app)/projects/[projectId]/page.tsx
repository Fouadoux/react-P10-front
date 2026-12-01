import { Suspense } from 'react'
import ProjectDetails from '@/components/projects/ProjectDetails'

/** Props of {@link ProjectPage}, given by Next. */
type ProjectPageProps = {
    /** The dynamic part of the URL: /projects/<projectId>. */
    params: Promise<{ projectId: string }>
}

/**
 * The page of one project (/projects/:projectId): header, contributors and tasks, shown with a loading text
 * while the project is read from the backend. An unknown project ends on the 404 page.
 *
 * @param props see {@link ProjectPageProps}
 * @returns the project page content (inside the logged-in layout)
 */
export default function ProjectPage({ params }: ProjectPageProps) {
    return (
        <div className="px-4 pb-12 pt-8 md:px-10 lg:px-[100px] lg:pt-[78px]">
            {/* The project comes from the backend (request-time read): streamed behind a Suspense */}
            <Suspense fallback={<p role="status" className="text-neutral-grey-800">Chargement du projet…</p>}>
                <ProjectDetails params={params} />
            </Suspense>
        </div>
    )
}
