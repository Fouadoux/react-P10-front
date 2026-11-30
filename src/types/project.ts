import type { TaskPriority, TaskStatus } from './task'
import type { UserSummary } from './user'

/**
 * Role of a user in a project, stored as a plain string by the backend:
 * - 'ADMIN' = administrator of the project
 * - 'CONTRIBUTOR' = simple contributor (the backend's default for a new member)
 */
export type ProjectRole = 'ADMIN' | 'CONTRIBUTOR';

/** One membership of a user in a project, as found in the `members` of a Project. */
export type ProjectMember = {
    /** Unique id of the membership (not the user's id). */
    id: string;
    /** Role of the member in the project. */
    role: ProjectRole;
    /** Date the user joined the project, as an ISO string. */
    joinedAt: string;
    /** Id of the member. */
    userId: string;
    /** Id of the project. */
    projectId: string;
    /** The member. */
    user: UserSummary;
};

/** A project as returned by GET /projects (and inside GET /projects/:id). */
export type Project = {
    /** Unique id of the project. */
    id: string;
    /** Name of the project. */
    name: string;
    /** Description of the project, or null when it has none. */
    description: string | null;
    /** Creation date, as an ISO string. */
    createdAt: string;
    /** Date of the last change, as an ISO string. */
    updatedAt: string;
    /** Id of the user who owns the project. */
    ownerId: string;
    /** The user who owns the project. */
    owner: UserSummary;
    /** The members of the project (the owner may appear here too). */
    members: ProjectMember[];
    /** Counters computed by the backend. */
    _count: {
        /** Number of tasks in the project. */
        tasks: number;
    };
    /** Role of the logged-in user in this project (null if none). */
    userRole: ProjectRole | null;
};

/** Content of `data` for a successful GET /projects. */
export type ProjectsData = {
    /** The projects the logged-in user owns or contributes to. */
    projects: Project[];
};

/**
 * Content of `data` for a successful GET /projects/:id (one project).
 * (The backend also sends the project's tasks here; we read them from /projects/:id/tasks instead.)
 */
export type ProjectData = {
    /** The requested project. */
    project: Project;
};

/** Content of `data` for a successful POST /projects: the created project. */
export type CreateProjectData = ProjectData;

/** Content of `data` for a successful POST /projects/:id/tasks (we only need the id of the created task). */
export type CreateTaskData = {
    /** The created task, reduced to its id. */
    task: { id: string };
};

/**
 * A task as returned by GET /projects/:id/tasks.
 * Not the same shape as the dashboard's Task: assignees and comments carry fewer fields here.
 */
export type ProjectTask = {
    /** Unique id of the task. */
    id: string;
    /** Title of the task. */
    title: string;
    /** Description of the task, or null when it has none. */
    description: string | null;
    /** Current status (À faire, En cours, Terminée, Annulée). */
    status: TaskStatus;
    /** Priority of the task. */
    priority: TaskPriority;
    /** Due date as an ISO string, or null when the task has none. */
    dueDate: string | null;
    /** Creation date, as an ISO string. */
    createdAt: string;
    /** Date of the last change, as an ISO string. */
    updatedAt: string;
    /** Id of the project the task belongs to. */
    projectId: string;
    /** Id of the user who created the task. */
    creatorId: string;
    /** The user who created the task. */
    creator: UserSummary;
    /** The project the task belongs to (id and name only). */
    project: { id: string; name: string };
    /** The assignments of the task: assignment id, assignment date (ISO string) and assigned user. */
    assignees: { id: string; assignedAt: string; user: UserSummary }[];
    /** The comments of the task: dates are ISO strings, author is the user who wrote it. */
    comments: { id: string; content: string; createdAt: string; updatedAt: string; author: UserSummary }[];
};

/** Content of `data` for a successful GET /projects/:id/tasks. */
export type ProjectTasksData = {
    /** The tasks of the project. */
    tasks: ProjectTask[];
};
