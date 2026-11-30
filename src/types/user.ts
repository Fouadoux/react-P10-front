/** The logged-in user as returned by POST /auth/login and GET /auth/profile. */
export type User = {
    /** Unique id of the user. */
    id: string;
    /** Email address, used to log in. */
    email: string;
    /** Full name ("Amélie Dupont"), or null when the user has not given one. */
    name: string | null;
    /** Creation date of the account, as an ISO string. */
    createdAt: string;
};

/** The user fields the backend exposes inside projects, tasks and comments. */
export type UserSummary = {
    /** Unique id of the user. */
    id: string;
    /** Full name, or null when the user has not given one. */
    name: string | null;
    /** Email address. */
    email: string;
};

/** Content of `data` for a successful POST /auth/login. */
export type LoginData = {
    /** The user who just logged in. */
    user: User;
    /** The JWT to send in the Authorization header (stored in the session cookie). */
    token: string;
};

/** Content of `data` for a successful GET /auth/profile. */
export type ProfileData = {
    /** The logged-in user. */
    user: User;
};
