import { type QueryClient } from '@tanstack/react-query'
import {
	type EventSourceClient,
	type EventSourceOptions,
} from 'eventsource-client'
import { type Context, type JSX, type PropsWithChildren } from 'react'

import { createHttp } from '../lib/http.js'

export type CompatFile = Omit<File, 'lastModified' | 'webkitRelativePath'>
export type ExpoFileDuckType = CompatFile & {
	exists: boolean
}
export type MapServerApiOptions = {
	getBaseUrl(): Promise<URL | string>
	/**
	 * We assume the passed fetch implementation will only accept a `string` as
	 * input, not a `URL` or `Request`, because right now the expo/fetch
	 * implementation will only accept a `string`. Adding this restriction will
	 * catch potential issues if we try to pass a URL in our code. Can be relaxed
	 * when https://github.com/expo/expo/issues/43193 is fixed upstream.
	 */
	fetch?(input: string, options?: RequestInit): Promise<Response>
}
export type MapServerApi = ReturnType<typeof createHttp> & {
	createEventSource(options: EventSourceOptions): EventSourceClient
	getMapStyleJsonUrl(mapId: string): Promise<string>
	uploadFile(
		path: string,
		file: CompatFile | ExpoFileDuckType,
		options?: {
			headers?: Record<string, string>
		},
	): Promise<Response>
}
/**
 * Utility function to create a MapServerApi instance.
 * Only exported for unit testing purposes.
 * @private
 *
 * @param opts.getBaseUrl A function that returns a promise that resolves to the base URL of the map server.
 * @param opts.fetch An optional custom fetch function to use for making requests to the map server. If not provided, the global `fetch` will be used.
 */
export declare function createMapServerApi({
	getBaseUrl,
	fetch,
}: MapServerApiOptions): MapServerApi
export declare const MapServerContext: Context<MapServerApi | null>
export type MapServerProviderProps = PropsWithChildren<
	MapServerApiOptions & {
		queryClient: QueryClient
	}
>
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
export declare function MapServerProvider({
	children,
	getBaseUrl,
	fetch,
	queryClient,
}: MapServerProviderProps): JSX.Element
/**
 * Internal hook to get the MapServerApi (instance of ky) from context.
 * Throws if used outside of MapServerProvider.
 */
export declare function useMapServerApi(): MapServerApi
