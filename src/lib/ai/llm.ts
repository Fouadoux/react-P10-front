import { GENERATED_TASKS_SCHEMA } from '@/lib/ai/schema'

/**
 * Calls to the LLM used by the "generate tasks with AI" feature.
 *
 * Works with any provider that exposes the "OpenAI-compatible" chat completions API
 * (OpenAI, Mistral, Groq, OpenRouter, Together, Ollama, Gemini and Anthropic compatibility modes...).
 * The provider is chosen with environment variables, so changing it never touches the code:
 *   AI_API_URL          base URL, e.g. https://api.mistral.ai/v1 or http://localhost:11434/v1 (required)
 *   AI_MODEL            model name, e.g. mistral-small-latest, gpt-4o-mini, llama3.1 (required)
 *   AI_API_KEY          secret key; may be empty for a local model (optional)
 *   AI_RESPONSE_FORMAT  how to ask for JSON: "json_schema" (default, strictest), "json_object" or "none"
 *                       (for providers that do not support the first ones: the prompt describes the shape anyway)
 */

/** Max time to wait for the provider's answer (30 seconds) before the call is aborted. */
const TIMEOUT_MS = 30_000

/**
 * How the JSON answer is requested from the provider (value of AI_RESPONSE_FORMAT):
 * - 'json_schema' = structured output checked against GENERATED_TASKS_SCHEMA (default, strictest)
 * - 'json_object' = any valid JSON object
 * - 'none' = no response_format sent: only the prompt describes the expected shape
 */
type ResponseFormatMode = 'json_schema' | 'json_object' | 'none'

/** Result of askLlm. Success: the text of the answer. Failure: a message that is safe to show to the user. */
export type LlmResult =
    | { ok: true; content: string }
    | { ok: false; message: string }

/** The only part of the provider's chat completions response that is read: the first choice. */
type ChatCompletionResponse = {
    /** The answers of the model: its text and why it stopped ("length" = cut because too long). */
    choices?: { message?: { content?: unknown }; finish_reason?: string }[]
}

/**
 * Reads AI_RESPONSE_FORMAT. Any missing or unknown value falls back to 'json_schema'.
 *
 * @returns the mode to use for the request
 */
const getResponseFormatMode = (): ResponseFormatMode => {
    const mode = process.env.AI_RESPONSE_FORMAT
    return mode === 'json_object' || mode === 'none' ? mode : 'json_schema'
}

/**
 * Builds the `response_format` part of the request body for the given mode.
 *
 * @param mode how the JSON answer is requested
 * @returns    an object to spread into the request body: { response_format: ... }, or {} for 'none'
 */
const buildResponseFormat = (mode: ResponseFormatMode) => {
    if (mode === 'json_schema') {
        return { response_format: { type: 'json_schema', json_schema: { name: 'GeneratedTasks', strict: true, schema: GENERATED_TASKS_SCHEMA } } }
    }
    if (mode === 'json_object') return { response_format: { type: 'json_object' } }
    return {}
}

/**
 * Asks the configured model for a JSON answer (POST {AI_API_URL}/chat/completions, aborted after 30 seconds).
 * Server only: the key is read from AI_API_KEY (no NEXT_PUBLIC_ prefix, so the browser never sees it).
 * The details of an error are only logged on the server: the user gets a generic sentence.
 * No temperature nor token limit is sent: some models refuse them, and the prompt already limits the answer.
 * Never throws: missing configuration, HTTP errors (429 has its own message), an answer cut for length,
 * an answer without text, a network error or a timeout all give { ok: false, message }.
 *
 * @param systemPrompt the rules given to the model
 * @param userMessage  the request and its context
 * @returns            the answer text, or a message to display
 */
export const askLlm = async (systemPrompt: string, userMessage: string): Promise<LlmResult> => {
    const baseUrl = process.env.AI_API_URL
    const model = process.env.AI_MODEL
    if (!baseUrl || !model) {
        return { ok: false, message: "La génération par l'IA n'est pas configurée sur ce serveur." }
    }
    const apiKey = process.env.AI_API_KEY

    try {
        const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
            },
            body: JSON.stringify({
                model,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userMessage },
                ],
                ...buildResponseFormat(getResponseFormatMode()),
            }),
            cache: 'no-store',
            signal: AbortSignal.timeout(TIMEOUT_MS),
        })

        if (!response.ok) {
            // The provider's own explanation (which limit was hit, which model is refused...) goes to the server log only
            const details = await response.text().catch(() => '')
            console.error(`The AI provider answered ${response.status}`, details.slice(0, 500), response.headers.get('retry-after') ? `(retry-after: ${response.headers.get('retry-after')}s)` : '')
            if (response.status === 429) return { ok: false, message: "Trop de demandes à l'IA, réessayez dans un instant." }
            return { ok: false, message: "L'IA est momentanément indisponible, réessayez plus tard." }
        }

        const body = await response.json() as ChatCompletionResponse
        const choice = body.choices?.[0]
        if (choice?.finish_reason === 'length') {
            return { ok: false, message: 'La réponse était trop longue. Demandez moins de tâches à la fois.' }
        }
        const content = choice?.message?.content
        if (typeof content !== 'string') {
            return { ok: false, message: "L'IA n'a pas renvoyé de réponse exploitable, réessayez." }
        }
        return { ok: true, content }
    } catch (error) {
        console.error('The AI call failed', error instanceof Error ? error.name : 'unknown error')
        return { ok: false, message: "Impossible de joindre l'IA, réessayez plus tard." }
    }
}

/**
 * Turns the text answered by the model into JSON. Some models wrap their JSON in a markdown fence
 * (```json ... ```) even when told not to: the fence is removed before parsing.
 *
 * @param content the text answered by the model
 * @returns       the parsed JSON (any shape), or null when it is not valid JSON
 *
 * @example
 * parseJsonContent('```json\n{"tasks": []}\n```') // { tasks: [] }
 * parseJsonContent('not json')                   // null
 */
export const parseJsonContent = (content: string): unknown => {
    const withoutFence = content.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
    try {
        return JSON.parse(withoutFence)
    } catch {
        return null
    }
}
