import type { ComapeoCoreClientApi } from '@comapeo/ipc'
import type { QueryClient } from '@tanstack/react-query'
import { type Context, type JSX, type PropsWithChildren } from 'react'

import {
	type ReceivedMapSharesStore,
	type ReceivedMapShareState,
	type SentMapSharesStore,
	type SentMapShareState,
} from '../lib/map-shares-stores.js'
import type { MapServerApi } from './MapServer.js'

/**
 * @internal
 */
export declare const ReceivedMapSharesContext: Context<ReceivedMapSharesStore | null>
/**
 * @internal
 */
export declare const SentMapSharesContext: Context<SentMapSharesStore | null>
type MapSharesProviderProps = PropsWithChildren<{
	clientApi: ComapeoCoreClientApi
	mapServerApi: MapServerApi
}>
/**
 * @internal
 */
export declare function ReceivedMapSharesProvider({
	children,
	clientApi,
	mapServerApi,
	queryClient,
}: MapSharesProviderProps & {
	queryClient: QueryClient
}): JSX.Element
/**
 * @internal
 */
export declare function SentMapSharesProvider({
	children,
	clientApi,
	mapServerApi,
}: MapSharesProviderProps): JSX.Element
/**
 * @internal
 */
export declare function useReceivedMapSharesActions(): {
	download({
		shareId,
	}: import('../lib/map-shares-stores.js').DownloadMapShareOptions): Promise<void>
	decline({
		shareId,
		reason,
	}: import('../lib/map-shares-stores.js').DeclineMapShareOptions): Promise<void>
	abort({
		shareId,
	}: import('../lib/map-shares-stores.js').AbortMapShareOptions): Promise<void>
}
/**
 * @internal
 */
export declare function useReceivedMapSharesState(): Array<ReceivedMapShareState>
export declare function useReceivedMapSharesState<T>(
	selector: (state: Array<ReceivedMapShareState>) => T,
): T
/**
 * @internal
 */
export declare function useSentMapSharesActions(): {
	createAndSend({
		receiverDeviceId,
		mapId,
	}: import('../lib/map-shares-stores.js').CreateAndSendMapShareOptions): Promise<
		import('@comapeo/map-server', {
			with: { 'resolution-mode': 'import' },
		}).MapShareState
	>
	cancel({
		shareId,
	}: import('../lib/map-shares-stores.js').CancelMapShareOptions): Promise<void>
}
/**
 * @internal
 */
export declare function useSentMapSharesState<T>(
	selector?: (state: Array<SentMapShareState>) => T,
): T
export {}
