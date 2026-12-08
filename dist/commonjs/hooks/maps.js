'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.useMapStyleUrl = useMapStyleUrl
exports.useImportCustomMapFile = useImportCustomMapFile
exports.useRemoveCustomMapFile = useRemoveCustomMapFile
exports.useGetCustomMapInfo = useGetCustomMapInfo
exports.useManyReceivedMapShares = useManyReceivedMapShares
exports.useSingleReceivedMapShare = useSingleReceivedMapShare
exports.useDownloadReceivedMapShare = useDownloadReceivedMapShare
exports.useDeclineReceivedMapShare = useDeclineReceivedMapShare
exports.useAbortReceivedMapShareDownload = useAbortReceivedMapShareDownload
exports.useSendMapShare = useSendMapShare
exports.useCancelSentMapShare = useCancelSentMapShare
exports.useSingleSentMapShare = useSingleSentMapShare
const constants_js_1 = require('@comapeo/map-server/constants.js')
const errors_js_1 = require('@comapeo/map-server/errors.js')
const react_query_1 = require('@tanstack/react-query')
const react_1 = require('react')
const MapServer_js_1 = require('../contexts/MapServer.js')
const MapShares_js_1 = require('../contexts/MapShares.js')
const react_query_js_1 = require('../lib/react-query.js')
/**
 * Get a URL that points to a StyleJSON resource served by the embedded HTTP server.
 *
 * @example
 * ```tsx
 * function ExampleWithoutRefreshToken() {
 *   const { data, isRefetching } = useMapStyleUrl()
 *
 *   console.log(data) // logs something like 'http://127.0.0.1:...'
 * }
 * ```
 */
function useMapStyleUrl() {
	const mapServerApi = (0, MapServer_js_1.useMapServerApi)()
	// TODO: Support custom maps
	const mapId = constants_js_1.DEFAULT_MAP_ID
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getStyleJsonUrlQueryKey)({ mapId }),
		queryFn: async () => {
			const result = await mapServerApi.getMapStyleJsonUrl(mapId)
			const u = new URL(result)
			// This ensures that every time this query is refetched, it will have a different search param, forcing the map to reload.
			u.searchParams.set('refresh_token', Date.now().toString())
			return u.href
		},
		// Keep this cached until the cache is manually invalidated by a map upload
		staleTime: Infinity,
		gcTime: Infinity,
	})
	return { data, error, isRefetching }
}
/**
 * Import a custom SMP map file, replacing any existing custom map. The mutation
 * resolves once the file is successfully uploaded and processed by the server.
 * If the file has an `upload` method (e.g. an expo-file-system `File`), it is
 * used for the upload so that the file is streamed from disk rather than read
 * into memory.
 *
 * @example
 * ```tsx
 * function MapImportExample() {
 *   const { mutate: importMap } = useImportCustomMapFile()
 *
 * }
 * ```
 */
function useImportCustomMapFile() {
	const mapServerApi = (0, MapServer_js_1.useMapServerApi)()
	const queryClient = (0, react_query_1.useQueryClient)()
	// TODO: Support importing to other custom map IDs, to support multiple maps.
	const mapId = constants_js_1.CUSTOM_MAP_ID
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ file }) => {
				if ('exists' in file && !file.exists) {
					throw new Error('File does not exist or is not accessible')
				}
				return mapServerApi.uploadFile(`maps/${mapId}`, file, {
					headers: {
						'Content-Type': 'application/octet-stream',
					},
				})
			},
			onSuccess: async () => {
				await (0, react_query_js_1.invalidateMapQueries)(queryClient, { mapId })
			},
		}),
	)
}
function useRemoveCustomMapFile() {
	const mapServerApi = (0, MapServer_js_1.useMapServerApi)()
	const queryClient = (0, react_query_1.useQueryClient)()
	const mapId = constants_js_1.CUSTOM_MAP_ID
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async () => {
				return mapServerApi.delete(`maps/${mapId}`)
			},
			onSuccess: async () => {
				await (0, react_query_js_1.invalidateMapQueries)(queryClient, { mapId })
			},
		}),
	)
}
/**
 * Get the map info for the custom map.
 *
 * Note that this is _not_ a suspenseful hook. The different read states should be explicitly handled at usage.
 *
 * @example
 * ```tsx
 * import { getErrorCode } from '@comapeo/core-react'
 *
 * function Example() {
 *   const mapInfo = useGetCustomMapInfo()
 *
 *   if (mapInfo.status === 'pending') {
 *     // handle pending...
 *   }
 *
 *   if (mapInfo.status === 'error') {
 *     if (getErrorCode(mapInfo.error) === 'MAP_NOT_FOUND') {
 *       // handle not found error...
 *     } else {
 *       // handle all other errors...
 *     }
 *   }
 *
 *   // Handle success state...
 *   console.log(mapInfo.data)
 * }
 * ```
 *
 */
function useGetCustomMapInfo() {
	const mapServerApi = (0, MapServer_js_1.useMapServerApi)()
	// TODO: Support custom maps
	const mapId = constants_js_1.CUSTOM_MAP_ID
	const result = (0, react_query_1.useQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getMapInfoQueryKey)({ mapId }),
		queryFn: async () => {
			return mapServerApi.get(`maps/${mapId}/info`).json()
		},
		// Keep this cached until the cache is manually invalidated by a map upload
		staleTime: Infinity,
		gcTime: Infinity,
	})
	return (0, react_query_js_1.filterQueryResult)(result)
}
// ============================================
// RECEIVER HOOKS
// ============================================
/**
 * Get all map shares that the device has received. Automatically updates when
 * new shares arrive or share states change.
 *
 * IMPORTANT: This hook will not trigger a re-render when download progress
 * updates, only when the status changes. This is to avoid excessive re-renders
 * during downloads. Use `useSingleReceivedMapShare` to get real-time updates on
 * a specific share, including download progress.
 *
 * @example
 * ```tsx
 * function MapSharesList() {
 *   const shares = useManyReceivedMapShares()
 *
 *   return shares.map(share => (
 *     <div key={share.shareId}>
 *       {share.mapName} from {share.senderDeviceName} - {share.state}
 *     </div>
 *   ))
 * }
 * ```
 */
function useManyReceivedMapShares() {
	return (0, MapShares_js_1.useReceivedMapSharesState)()
}
/**
 * Get a single received map share based on its shareId.
 *
 * @param opts.shareId ID of the map share
 *
 * @throws An error with code `'MAP_SHARE_NOT_FOUND'` if no received share
 *   with the given `shareId` exists.
 *
 * @example
 * ```tsx
 * function MapShareDetail({ shareId }: { shareId: string }) {
 *   const share = useSingleReceivedMapShare({ shareId })
 *
 *   return <div>{share.mapName} - {share.state}</div>
 * }
 * ```
 */
function useSingleReceivedMapShare({ shareId }) {
	const mapShare = (0, MapShares_js_1.useReceivedMapSharesState)(
		(0, react_1.useCallback)(
			(shares) => shares.find((s) => s.shareId === shareId),
			[shareId],
		),
	)
	if (!mapShare) {
		throw new errors_js_1.errors.MAP_SHARE_NOT_FOUND(
			`Received map share with id ${shareId} not found`,
		)
	}
	return mapShare
}
/**
 * Accept and download a map share that has been received. The mutate promise
 * resolves once the map _starts_ downloading, before it finishes downloading.
 * Use `useManyReceivedMapShares` or `useSingleReceivedMapShare` to track
 * download progress and final status.
 *
 * If the sender canceled the share before the receiver calls this, the
 * mutation will still resolve (the download starts), but the share status will
 * end up as `'canceled'` rather than `'completed'`. This is the only way the
 * receiver discovers that a share has been canceled — check `share.status`
 * after the download settles.
 *
 * @throws An error with code `'MAP_SHARE_CANCELED'` if the share is already
 *   known to be canceled (i.e. `status` is `'canceled'` in the store, e.g.
 *   after a previous download attempt discovered the cancellation).
 * @throws An error with code `'INVALID_STATUS_TRANSITION'` if the share is
 *   not in a valid state to start downloading (e.g. already downloading,
 *   completed, or declined).
 * @throws An error with code `'MAP_SHARE_NOT_FOUND'` if no share with the
 *   given `shareId` exists in the store.
 *
 * @example
 * ```tsx
 * function AcceptButton({ shareId }: { shareId: string }) {
 *   const { mutate: accept } = useDownloadReceivedMapShare()
 *
 *   return <button onClick={() => accept({ shareId })}>Accept</button>
 * }
 * ```
 */
function useDownloadReceivedMapShare() {
	const { download } = (0, MapShares_js_1.useReceivedMapSharesActions)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (options) => {
				return download(options)
			},
		}),
	)
}
/**
 * Decline a map share that has been received. Notifies the sender that the
 * share was declined. The share status is only updated to `'declined'` after
 * the server confirms the decline — there is no optimistic update.
 *
 * If the sender canceled the share before the decline reaches the server, the
 * share status will transition to `'canceled'` (not `'error'`) and the
 * mutation will throw a `MapShareCanceledError`.
 *
 * @throws An error with code `'MAP_SHARE_CANCELED'` if the share is already
 *   known to be canceled, or if the server reports that the sender canceled
 *   the share while the decline was in flight. In both cases `share.status`
 *   will be `'canceled'`.
 * @throws An error with code `'INVALID_STATUS_TRANSITION'` if the share is
 *   not in `status='pending'` (e.g. already downloading, completed, or
 *   declined).
 * @throws An error with code `'MAP_SHARE_NOT_FOUND'` if no share with the
 *   given `shareId` exists in the store.
 *
 * @example
 * ```tsx
 * import { DeclineReason } from '@comapeo/core-react'
 * function DeclineButton({ shareId }: { shareId: string }) {
 *   const { mutate: decline } = useDeclineReceivedMapShare()
 *
 *   return (
 *     <button onClick={() => decline({ shareId, reason: DeclineReason.user_rejected })}>
 *       Decline
 *     </button>
 *   )
 * }
 * ```
 */
function useDeclineReceivedMapShare() {
	const { decline } = (0, MapShares_js_1.useReceivedMapSharesActions)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (options) => {
				return decline(options)
			},
		}),
	)
}
/**
 * Abort an in-progress map share download.
 *
 * @throws An error with code `'MAP_SHARE_CANCELED'` if the share is already
 *   known to be canceled.
 * @throws An error with code `'INVALID_STATUS_TRANSITION'` if the share is
 *   not in `status='downloading'` (e.g. still pending, already completed, or
 *   declined).
 * @throws An error with code `'MAP_SHARE_NOT_FOUND'` if no share with the
 *   given `shareId` exists in the store.
 * @throws An error with code `'DOWNLOAD_NOT_FOUND'` if no download is
 *   currently tracked for this share (e.g. the download was never started).
 *
 * @example
 * ```tsx
 * function AbortButton({ shareId }: { shareId: string }) {
 *   const { mutate: abort } = useAbortReceivedMapShareDownload()
 *
 *   return <button onClick={() => abort({ shareId })}>Cancel Download</button>
 * }
 * ```
 */
function useAbortReceivedMapShareDownload() {
	const { abort } = (0, MapShares_js_1.useReceivedMapSharesActions)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (options) => {
				return abort(options)
			},
		}),
	)
}
// ============================================
// SENDER HOOKS
// ============================================
/**
 * Share a map with a device. The mutation resolves immediately after sending
 * the share offer, without waiting for the recipient to accept or reject. The
 * mutation resolves with the created map share object, including its ID, which
 * can be used to track the share status with `useSingleSentMapShare`.
 *
 * @example
 * ```tsx
 * function SendMapButton({ projectId, deviceId }: { projectId: string; deviceId: string }) {
 *	const { mutate: send } = useSendMapShare()
 *
 *	return (
 *		<button
 *			onClick={() =>
 *				send({ receiverDeviceId: deviceId, mapId: 'custom' }, {
 *                    onSuccess: (mapShare) => {
 *                        console.log('Share sent with id', mapShare.shareId)
 *                    }
 *              )
 *			}
 *		>
 *			Send Map
 *		</button>
 *	)
 * }
 * ```
 */
function useSendMapShare() {
	const { createAndSend } = (0, MapShares_js_1.useSentMapSharesActions)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (options) => {
				return createAndSend(options)
			},
		}),
	)
}
/**
 * Cancel a map share that was previously sent. If the recipient has not yet
 * started downloading the share, they will not be notified until they attempt
 * to accept the share and begin downloading it. If they are already downloading
 * the share, the download will be canceled before completion. If the download
 * is already complete, this action will throw an error.
 *
 * @throws An error with code `'INVALID_STATUS_TRANSITION'` if the share is
 *   not in `status='pending'` or `status='downloading'` (e.g. already
 *   completed, canceled, aborted, or declined).
 * @throws An error with code `'MAP_SHARE_NOT_FOUND'` if no share with the
 *   given `shareId` exists in the store.
 *
 * @param opts.projectId Public ID of project to request the map share cancellation for.
 *
 * @example
 * ```tsx
 * function CancelShareButton({ projectId, shareId }: { projectId: string; shareId: string }) {
 *   const { mutate: cancel } = useRequestCancelMapShare({ projectId })
 *
 *   return <button onClick={() => cancel({ shareId })}>Cancel Share</button>
 * }
 * ```
 */
function useCancelSentMapShare() {
	const { cancel } = (0, MapShares_js_1.useSentMapSharesActions)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (options) => {
				return cancel(options)
			},
		}),
	)
}
/**
 * Track the status and progress of a sent map share. Returns the current state
 * of the share, updated in real-time. When the recipient starts downloading, or
 * if they decline the share, then the returned share will update.
 *
 * @throws An error with code `'MAP_SHARE_NOT_FOUND'` if no sent share with
 *   the given `shareId` exists in the store.
 *
 * @param opts.shareId ID of the sent map share
 *
 * @example
 * ```tsx
 * function SentShareStatus({ shareId }: { shareId: string }) {
 *   const mapShare = useSingleSentMapShare({ shareId })
 *
 *   return (<div>
 * 		<div>Share status: {mapShare.status}</div>
 *    {mapShare.status === 'pending' && <div>Waiting for recipient to accept...</div>}
 *   	{mapShare.status === 'downloading' && (<div>Download in progress: {mapShare.downloadProgress}%</div>)}
 *   	{mapShare.status === 'declined' && <div>Share was declined by recipient</div>}
 * 	  {mapShare.status === 'canceled' && <div>Share was canceled</div>}
 *   </div>)
 * }
 * ```
 */
function useSingleSentMapShare({ shareId }) {
	const mapShare = (0, MapShares_js_1.useSentMapSharesState)(
		(0, react_1.useCallback)(
			(shares) => shares.find((s) => s.shareId === shareId),
			[shareId],
		),
	)
	if (!mapShare) {
		throw new errors_js_1.errors.MAP_SHARE_NOT_FOUND(
			`Sent map share with id ${shareId} not found`,
		)
	}
	return mapShare
}
