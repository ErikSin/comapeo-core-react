import type { JsonValue } from 'type-fest'

type HttpInit = RequestInit & {
	json?: JsonValue
}
type ResponsePromise = Promise<Response> & {
	json<T = unknown>(): Promise<T>
	text(): Promise<string>
}
type Input = string | URL
/**
 * http - A minimal fetch wrapper to reduce some boilerplate.
 *
 * @example
 * ```js
 *   import { createHttp } from './http.js'
 *   const http = createHttp(myCustomFetch)
 *
 *   const data = await http.get('https://api.example.com/items').json()
 *   await http.post('https://api.example.com/items', { json: { name: 'foo' } }).json()
 * ```
 */
declare function createHttp(
	fetchFn?: (input: string | URL, init?: RequestInit) => Promise<Response>,
): Record<
	'head' | 'get' | 'post' | 'put' | 'patch' | 'delete',
	(input: Input, options?: HttpInit) => ResponsePromise
>
type HTTPErrorObject = {
	message?: string
	code?: string
	[key: string]: unknown
}
/**
 * HTTPError - Custom error class to represent HTTP errors with additional context.
 */
declare class HTTPError extends Error {
	readonly response: Response
	readonly status: number
	readonly code: string;
	[key: string]: unknown
	constructor(
		response: Response,
		{
			method,
			url,
			...body
		}: {
			method: string
			url: string
		} & HTTPErrorObject,
	)
}
/**
 * Type guard to check if an error is an instance of HTTPError.
 */
declare function isHTTPError(error: unknown): error is HTTPError
export { createHttp, HTTPError, isHTTPError }
