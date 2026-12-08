'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.MapServerContext = void 0
exports.createMapServerApi = createMapServerApi
exports.MapServerProvider = MapServerProvider
exports.useMapServerApi = useMapServerApi
const eventsource_client_1 = require('eventsource-client')
const react_1 = require('react')
const client_js_1 = require('../hooks/client.js')
const http_js_1 = require('../lib/http.js')
const MapShares_js_1 = require('./MapShares.js')
function isExpoFileWithUpload(file) {
	return 'upload' in file && typeof file.upload === 'function'
}
/**
 * Utility function to create a MapServerApi instance.
 * Only exported for unit testing purposes.
 * @private
 *
 * @param opts.getBaseUrl A function that returns a promise that resolves to the base URL of the map server.
 * @param opts.fetch An optional custom fetch function to use for making requests to the map server. If not provided, the global `fetch` will be used.
 */
function createMapServerApi({ getBaseUrl, fetch = globalThis.fetch }) {
	const wrappedFetch = async (input, init) => {
		const baseUrl = await getBaseUrl()
		return fetch(new URL(input, baseUrl).href, init)
	}
	const api = (0, http_js_1.createHttp)(wrappedFetch)
	Object.defineProperty(api, 'createEventSource', {
		value: (options) => {
			return (0, eventsource_client_1.createEventSource)({
				...options,
				fetch: async (input, init) => {
					const baseUrl = await getBaseUrl()
					return fetch(new URL(input, baseUrl).href, init)
				},
			})
		},
	})
	Object.defineProperty(api, 'getMapStyleJsonUrl', {
		value: async (mapId) => {
			const baseUrl = await getBaseUrl()
			return new URL(`/maps/${mapId}/style.json`, baseUrl).href
		},
	})
	Object.defineProperty(api, 'uploadFile', {
		value: async (path, file, options = {}) => {
			if (!isExpoFileWithUpload(file)) {
				return api.put(path, { body: file, headers: options.headers })
			}
			// expo-file-system's File.upload() streams the file from disk, unlike
			// expo/fetch, which reads the whole request body into memory.
			const baseUrl = await getBaseUrl()
			const url = new URL(path, baseUrl).href
			const result = await file.upload(url, {
				httpMethod: 'PUT',
				headers: options.headers,
				// The map server runs in-process: an iOS background session (the
				// default), which outlives app suspension, cannot reach it.
				sessionType: 'foreground',
			})
			const canHaveBody = ![204, 205, 304].includes(result.status)
			const response = new Response(canHaveBody ? result.body : null, {
				status: result.status,
				headers: result.headers,
			})
			if (!response.ok) {
				let errorBody = {}
				try {
					const parsed = JSON.parse(result.body)
					if (typeof parsed === 'object' && parsed !== null) {
						errorBody = parsed
					}
				} catch {
					// Non-JSON error body: fall back to the default HTTPError message
				}
				throw new http_js_1.HTTPError(response, {
					method: 'PUT',
					url,
					...errorBody,
				})
			}
			return response
		},
	})
	return api
}
exports.MapServerContext = (0, react_1.createContext)(null)
/**
 * Create a context provider that holds a `MapServerFetch` function, which waits
 * for the map server to be ready before making requests.
 *
 * @param opts.children React children node
 * @param opts.getBaseUrl A function that returns a promise that resolves to the base URL of the map server.
 * @param opts.fetch An optional custom fetch function to use for making requests to the map server. If not provided, the global `fetch` will be used.
 *
 * @example
 * ```tsx
 * import { createServer } from '@comapeo/map-server'
 *
 * const server = createServer()
 * const listenPromise = server.listen()
 *
 * const getBaseUrl = async () => {
 *   const { localPort } = await listenPromise
 *   return new URL(`http://localhost:${localPort}/`)
 * }
 *
 * const mapServerApi = createMapServerApi({ getBaseUrl })
 *
 * function App() {
 *   return (
 *     <MapServerProvider mapServerApi={mapServerApi}>
 *       <MyApp />
 *     </MapServerProvider>
 *   )
 * }
 * ```
 */
function MapServerProvider({ children, getBaseUrl, fetch, queryClient }) {
	const clientApi = (0, client_js_1.useClientApi)()
	const mapServerApi = (0, react_1.useMemo)(
		() => createMapServerApi({ getBaseUrl, fetch }),
		[getBaseUrl, fetch],
	)
	return (0, react_1.createElement)(
		exports.MapServerContext.Provider,
		{ value: mapServerApi },
		(0, react_1.createElement)(
			MapShares_js_1.SentMapSharesProvider,
			{ clientApi, mapServerApi },
			(0, react_1.createElement)(
				MapShares_js_1.ReceivedMapSharesProvider,
				{ clientApi, mapServerApi, queryClient },
				children,
			),
		),
	)
}
/**
 * Internal hook to get the MapServerApi (instance of ky) from context.
 * Throws if used outside of MapServerProvider.
 */
function useMapServerApi() {
	const api = (0, react_1.useContext)(exports.MapServerContext)
	if (!api) {
		throw new Error('useMapServerApi must be used within a MapServerProvider')
	}
	return api
}
