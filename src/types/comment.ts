import type { UserSummary } from './user'

/** A comment of a task, as found in the `comments` of a task returned by GET /dashboard/assigned-tasks. */
export type Comment = {
    /** Unique id of the comment. */
    id: string;
    /** Text of the comment. */
    content: string;
    /** Creation date, as an ISO string. */
    createdAt: string;
    /** Date of the last change, as an ISO string. */
    updatedAt: string;
    /** Id of the task the comment belongs to. */
    taskId: string;
    /** Id of the user who wrote the comment. */
    authorId: string;
    /** The user who wrote the comment. */
    author: UserSummary;
};
