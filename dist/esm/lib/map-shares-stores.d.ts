import type { MapShare } from '@comapeo/core'
import type { ComapeoCoreClientApi } from '@comapeo/ipc'
import { type MapShareState as ServerMapShareState } from '@comapeo/map-server'
import type { QueryClient } from '@tanstack/react-query'
import type { Simplify } from 'type-fest'

import type { MapServerApi } from '../contexts/MapServer.js'

type DistributedIntersection<T, U> = U extends unknown ? Simplify<T & U> : never
export type ReceivedMapShareState = DistributedIntersection<
	Simplify<MapShare>,
	ServerMapShareState
>
export type SentMapShareState = ServerMapShareState
export type ReceivedMapSharesStore = ReturnType<
	typeof createReceivedMapSharesStore
>
export type SentMapSharesStore = ReturnType<typeof createSentMapSharesStore>
/**
 * Error codes for map share operations. Use with {@link getErrorCode} to safely
 * check the error code of an unknown error thrown by a map share mutation, or
 * to check the `error.code` on a share in `status='error'`.
 *
 * ## Receiver errors
 *
 * **Mutation errors** (thrown by receiver hooks, check via
 * `getErrorCode(mutation.error)`):
 * - `MAP_SHARE_CANCELED` — the sender canceled the share
 * - `INVALID_STATUS_TRANSITION` — the action is not valid for the share's
 *   current status (e.g. declining a share that is already downloading)
 * - `MAP_SHARE_NOT_FOUND` — no share with the given `shareId` exists
 * - `DOWNLOAD_NOT_FOUND` — abort was called but no download is tracked for
 *   this share
 *
 * **Share state errors** (on received `share.error.code` when
 * `share.status === 'error'`):
 * - `DOWNLOAD_ERROR` — the download failed (network, disk, or server error)
 * - `DECLINE_CANNOT_CONNECT` — the decline was accepted locally but the sender
 *   could not be reached to notify them
 *
 * ## Sender errors
 *
 * **Mutation errors** (thrown by sender hooks, check via
 * `getErrorCode(mutation.error)`):
 * - `INVALID_STATUS_TRANSITION` — the action is not valid for the share's
 *   current status (e.g. canceling a share that is already canceled)
 * - `MAP_SHARE_NOT_FOUND` — no share with the given `shareId` exists
 *
 * **Share state errors** (on sent `share.error.code` when
 * `share.status === 'error'`):
 * - `CANCEL_SHARE_NOT_CANCELABLE` — the cancel request reached the server but
 *   the share is already in a final state (e.g. completed or declined)
 *
 * ## Common
 *
 * - `UNKNOWN_ERROR` — fallback when the original error has no specific code.
 *   Can appear as both a mutation error and a share state error for either
 *   sender or receiver.
 *
 * @example
 * ```tsx
 * import { getErrorCode, MapShareErrorCode } from '@comapeo/core-react'
 *
 * // Receiver: checking a mutation error
 * const decline = useDeclineReceivedMapShare()
 * // ... after mutation fails:
 * if (getErrorCode(decline.error) === MapShareErrorCode.MAP_SHARE_CANCELED) {
 *   // Show "this share was canceled by the sender"
 * }
 * ```
 *
 * @example
 * ```tsx
 * // Receiver: checking a share state error
 * const share = useSingleReceivedMapShare({ shareId })
 * if (share.status === 'error') {
 *   if (share.error.code === MapShareErrorCode.DOWNLOAD_ERROR) {
 *     // Show "download failed, try again?"
 *   }
 * }
 * ```
 */
export declare const MapShareErrorCode: {
	/** Receiver: the sender canceled the share before the action could complete */
	readonly MAP_SHARE_CANCELED: 'MAP_SHARE_CANCELED'
	/** Receiver/Sender: the action is not valid for the share's current status */
	readonly INVALID_STATUS_TRANSITION: 'INVALID_STATUS_TRANSITION'
	/** Receiver/Sender: no map share with the given `shareId` exists in the store */
	readonly MAP_SHARE_NOT_FOUND: 'MAP_SHARE_NOT_FOUND'
	/** Receiver: abort was called but no download is tracked for this share */
	readonly DOWNLOAD_NOT_FOUND: 'DOWNLOAD_NOT_FOUND'
	/** Receiver: the download failed due to a network, disk, or server error */
	readonly DOWNLOAD_ERROR: 'DOWNLOAD_ERROR'
	/** Receiver: could not connect to the sender to notify them of the decline */
	readonly DECLINE_CANNOT_CONNECT: 'DECLINE_CANNOT_CONNECT'
	/** Sender: cancel failed because the share is already in a final state on the server */
	readonly CANCEL_SHARE_NOT_CANCELABLE: 'CANCEL_SHARE_NOT_CANCELABLE'
	/** Receiver/Sender: fallback code when the original error has no specific code */
	readonly UNKNOWN_ERROR: 'UNKNOWN_ERROR'
}
/**
 * Safely extract the `code` property from an unknown error. Returns `undefined`
 * if the value is not an Error or has no string `code` property.
 *
 * @example
 * ```tsx
 * import { getErrorCode, MapShareErrorCode } from '@comapeo/core-react'
 *
 * try {
 *   await decline.mutateAsync({ shareId, reason: 'user_rejected' })
 * } catch (e) {
 *   const code = getErrorCode(e)
 *   if (code === MapShareErrorCode.MAP_SHARE_CANCELED) {
 *     // handle cancellation
 *   }
 * }
 * ```
 */
export declare function getErrorCode(error: unknown): string | undefined
/** Known reasons for declining a map share */
export declare const DeclineReason: {
	/** User explicitly rejected the map share */
	readonly user_rejected: 'user_rejected'
	/** Device storage is full */
	readonly storage_full: 'storage_full'
}
/** Options for downloading a received map share */
export type DownloadMapShareOptions = {
	/** ID of the map share to download */
	shareId: string
}
/** Options for declining a received map share */
export type DeclineMapShareOptions = {
	/** ID of the map share to decline */
	shareId: string
	/** Reason for declining (e.g., 'user_rejected', 'storage_full') */
	reason: (typeof DeclineReason)[keyof typeof DeclineReason] | (string & {})
}
/** Options for aborting an in-progress map share download */
export type AbortMapShareOptions = {
	/** ID of the map share download to abort */
	shareId: string
}
/** Options for creating and sending a map share */
export type CreateAndSendMapShareOptions = {
	/** Device ID of the recipient */
	receiverDeviceId: string
	/** ID of the map to share - not needed until we support multiple maps */
	mapId?: string
}
/** Options for canceling a sent map share */
export type CancelMapShareOptions = {
	/** ID of the map share to cancel */
	shareId: string
}
/**
 * Thrown when a receiver action (download, decline, or abort) is attempted on a
 * map share that has been canceled by the sender. Has `code: 'MAP_SHARE_CANCELED'`.
 */
export declare class MapShareCanceledError extends Error {
	code: 'MAP_SHARE_CANCELED'
	constructor(shareId: string)
}
/**
 * Thrown when an action is attempted on a map share whose current status does
 * not allow the requested transition (e.g. declining a share that is already
 * downloading, or aborting a share that is still pending).
 * Has `code: 'INVALID_STATUS_TRANSITION'`.
 */
export declare class InvalidStatusTransitionError extends Error {
	code: 'INVALID_STATUS_TRANSITION'
	constructor(current: string, next: string)
}
/**
 * Store and actions for received map shares.
 */
export declare function createReceivedMapSharesStore({
	clientApi,
	mapServerApi,
	queryClient,
}: {
	clientApi: ComapeoCoreClientApi
	mapServerApi: MapServerApi
	queryClient: QueryClient
}): {
	subscribe: (listener: () => void) => () => boolean
	getSnapshot: () => ReceivedMapShareState[]
	actions: {
		download({ shareId }: DownloadMapShareOptions): Promise<void>
		decline({ shareId, reason }: DeclineMapShareOptions): Promise<void>
		abort({ shareId }: AbortMapShareOptions): Promise<void>
	}
}
/**
 * Store and actions for sent map share.
 */
export declare function createSentMapSharesStore({
	clientApi,
	mapServerApi,
}: {
	clientApi: ComapeoCoreClientApi
	mapServerApi: MapServerApi
}): {
	subscribe: (listener: () => void) => () => boolean
	getSnapshot: () => ServerMapShareState[]
	actions: {
		createAndSend({
			receiverDeviceId,
			mapId,
		}: CreateAndSendMapShareOptions): Promise<ServerMapShareState>
		cancel({ shareId }: CancelMapShareOptions): Promise<void>
	}
}
export {}
