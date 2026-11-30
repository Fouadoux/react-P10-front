/** A field-level validation error sent by the backend (400 responses), listed in `data.errors`. */
export type Errors = {
    /** Name of the invalid field, e.g. "email". */
    field: string,
    /** Message explaining what is wrong with the field (in French, ready to display). */
    message: string,
}

/** Envelope of every successful backend response; T is the shape of `data`. */
export type ApiSuccess<T> = {
    /** Always true: tells this envelope apart from ApiError. */
    success: true;
    /** Short message from the backend describing the result. */
    message: string;
    /** The payload of the response (its shape depends on the route). */
    data: T;
};

/** Envelope of every failed backend response (also fabricated by apiFetch when the backend cannot be reached). */
export type ApiError = {
    /** Always false: tells this envelope apart from ApiSuccess. */
    success: false;
    /** Message describing the failure. */
    message: string;
    /** Technical detail of the error, when the backend (or apiFetch) gives one. */
    error?: string;
    /** HTTP status code (401 = token refused); absent when the backend could not be reached. */
    status?: number;
    /** Only present for 400 validation errors. */
    data?: {
        /** One entry per invalid field. */
        errors: Errors[];
    };
};

/** Discriminated union: checking `success` tells TypeScript which one it is. */
export type ApiResponse<T> = ApiSuccess<T> | ApiError;
