import type { Comment } from './comment'
import type { UserSummary } from './user'

/**
 * Status of a task, stored as a plain string by the backend:
 * - 'TODO' = À faire
 * - 'IN_PROGRESS' = En cours
 * - 'DONE' = Terminée
 * - 'CANCELLED' = Annulée
 */
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED';
/**
 * Priority of a task, stored as a plain string by the backend:
 * - 'LOW' = low
 * - 'MEDIUM' = medium (the backend's default)
 * - 'HIGH' = high
 * - 'URGENT' = urgent, the most important one
 */
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

/** One assignment of a task to a user, as found in the `assignees` of a Task. */
export type TaskAssignee = {
    /** Unique id of the assignment (not the user's id). */
    id: string;
    /** Date the user was assigned, as an ISO string. */
    assignedAt: string;
    /** Id of the assigned task. */
    taskId: string;
    /** Id of the assigned user. */
    userId: string;
    /** The assigned user. */
    user: UserSummary;
};

/** A task as returned by GET /dashboard/assigned-tasks (with its project, assignees and comments). */
export type Task = {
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
    /** The project the task belongs to. */
    project: {
        /** Unique id of the project. */
        id: string;
        /** Name of the project. */
        name: string;
        /** Description of the project, or null when it has none. */
        description: string | null;
    };
    /** The users assigned to the task. */
    assignees: TaskAssignee[];
    /** The comments of the task. */
    comments: Comment[];
};

/** Content of `data` for a successful GET /dashboard/assigned-tasks. */
export type AssignedTasksData = {
    /** The tasks assigned to the logged-in user. */
    tasks: Task[];
};
