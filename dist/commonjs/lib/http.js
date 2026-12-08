'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.HTTPError = void 0
exports.createHttp = createHttp
exports.isHTTPError = isHTTPError
const requestMethods = ['get', 'post', 'put', 'patch', 'head', 'delete']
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
function createHttp(fetchFn = globalThis.fetch) {
	const alias =
		(method) =>
		(input, options = {}) => {
			const { json, headers, ...rest } = options
			const h = new Headers(headers)
			if (json !== undefined) {
				rest.body = JSON.stringify(json)
				if (!h.has('content-type')) h.set('content-type', 'application/json')
			}
			if (!h.has('accept')) h.set('accept', 'application/json')
			const responsePromise = fetchFn(input, {
				...rest,
				method,
				headers: h,
			}).then((response) => {
				if (!response.ok)
					throw new HTTPError(response, { method, url: input.toString() })
				return response
			})
			responsePromise.json = () =>
				responsePromise
					.catch((e) => {
						// For http errors, parse the body as json to get the error details, but rethrow other errors (e.g. network errors)
						if (isHTTPError(e)) return e.response
						throw e
					})
					.then(async (r) => {
						if (r.status === 204) return ''
						const text = await r.text()
						const parsed = text === '' ? '' : JSON.parse(text)
						if (r.ok) return parsed
						throw new HTTPError(r, {
							method: options.method ?? 'GET',
							url: input.toString(),
							...parsed,
						})
					})
			responsePromise.text = () => responsePromise.then((r) => r.text())
			return responsePromise
		}
	const http = {}
	for (const method of requestMethods) {
		http[method] = alias(upperCase(method))
	}
	return http
}
/**
 * HTTPError - Custom error class to represent HTTP errors with additional context.
 */
class HTTPError extends Error {
	response
	status
	code = 'UNKNOWN_ERROR'
	constructor(response, { method, url, ...body }) {
		const status = response.status || 500
		const message =
			body.message || `Request failed with ${status}: ${method} ${url}`
		super(message)
		Object.assign(this, body)
		// override status in body with status from response
		this.status = status
		this.name = 'HTTPError'
		this.response = response
	}
}
exports.HTTPError = HTTPError
/**
 * Type guard to check if an error is an instance of HTTPError.
 */
function isHTTPError(error) {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	return error instanceof HTTPError || error?.name === HTTPError.name
}
function upperCase(str) {
	return str.toUpperCase()
}
