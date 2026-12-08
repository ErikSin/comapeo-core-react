import { type ExpoFileDuckType } from '../contexts/MapServer.js'
import type {
	AbortMapShareOptions,
	CancelMapShareOptions,
	CreateAndSendMapShareOptions,
	DeclineMapShareOptions,
	DownloadMapShareOptions,
	ReceivedMapShareState,
	SentMapShareState,
} from '../lib/map-shares-stores.js'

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
export declare function useMapStyleUrl(): {
	data: string
	error: Error | null
	isRefetching: boolean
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
export declare function useImportCustomMapFile():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					Response,
					Error,
					{
						file: File | ExpoFileDuckType
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Response,
						Error,
						{
							file: File | ExpoFileDuckType
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Response,
					Error,
					{
						file: File | ExpoFileDuckType
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					Response,
					Error,
					{
						file: File | ExpoFileDuckType
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Response,
						Error,
						{
							file: File | ExpoFileDuckType
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Response,
					Error,
					{
						file: File | ExpoFileDuckType
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					Response,
					Error,
					{
						file: File | ExpoFileDuckType
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Response,
						Error,
						{
							file: File | ExpoFileDuckType
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Response,
					Error,
					{
						file: File | ExpoFileDuckType
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					Response,
					Error,
					{
						file: File | ExpoFileDuckType
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Response,
						Error,
						{
							file: File | ExpoFileDuckType
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Response,
					Error,
					{
						file: File | ExpoFileDuckType
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
export declare function useRemoveCustomMapFile():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					Response,
					Error,
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Response,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Response,
					Error,
					void,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					Response,
					Error,
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Response,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Response,
					Error,
					void,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					Response,
					Error,
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Response,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Response,
					Error,
					void,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					Response,
					Error,
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Response,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Response,
					Error,
					void,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useGetCustomMapInfo():
	| Pick<
			import('@tanstack/react-query').QueryObserverRefetchErrorResult<
				{
					name: string
					size: number
					created: number
				},
				Error
			>,
			'data' | 'error' | 'status' | 'isRefetching'
	  >
	| Pick<
			import('@tanstack/react-query').QueryObserverSuccessResult<
				{
					name: string
					size: number
					created: number
				},
				Error
			>,
			'data' | 'error' | 'status' | 'isRefetching'
	  >
	| Pick<
			import('@tanstack/react-query').QueryObserverLoadingErrorResult<
				{
					name: string
					size: number
					created: number
				},
				Error
			>,
			'data' | 'error' | 'status' | 'isRefetching'
	  >
	| Pick<
			import('@tanstack/react-query').QueryObserverLoadingResult<
				{
					name: string
					size: number
					created: number
				},
				Error
			>,
			'data' | 'error' | 'status' | 'isRefetching'
	  >
	| Pick<
			import('@tanstack/react-query').QueryObserverPendingResult<
				{
					name: string
					size: number
					created: number
				},
				Error
			>,
			'data' | 'error' | 'status' | 'isRefetching'
	  >
	| Pick<
			import('@tanstack/react-query').QueryObserverPlaceholderResult<
				{
					name: string
					size: number
					created: number
				},
				Error
			>,
			'data' | 'error' | 'status' | 'isRefetching'
	  >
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
export declare function useManyReceivedMapShares(): ReceivedMapShareState[]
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
export declare function useSingleReceivedMapShare({
	shareId,
}: {
	shareId: string
}): ReceivedMapShareState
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
export declare function useDownloadReceivedMapShare():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					DownloadMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						DownloadMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					DownloadMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					void,
					Error,
					DownloadMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						DownloadMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					DownloadMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					void,
					Error,
					DownloadMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						DownloadMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					DownloadMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					void,
					Error,
					DownloadMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						DownloadMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					DownloadMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useDeclineReceivedMapShare():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					DeclineMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						DeclineMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					DeclineMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					void,
					Error,
					DeclineMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						DeclineMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					DeclineMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					void,
					Error,
					DeclineMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						DeclineMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					DeclineMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					void,
					Error,
					DeclineMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						DeclineMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					DeclineMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useAbortReceivedMapShareDownload():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					AbortMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						AbortMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					AbortMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					void,
					Error,
					AbortMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						AbortMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					AbortMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					void,
					Error,
					AbortMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						AbortMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					AbortMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					void,
					Error,
					AbortMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						AbortMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					AbortMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useSendMapShare():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					import('@comapeo/map-server', {
						with: { 'resolution-mode': 'import' },
					}).MapShareState,
					Error,
					CreateAndSendMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						import('@comapeo/map-server', {
							with: { 'resolution-mode': 'import' },
						}).MapShareState,
						Error,
						CreateAndSendMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					import('@comapeo/map-server', {
						with: { 'resolution-mode': 'import' },
					}).MapShareState,
					Error,
					CreateAndSendMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					import('@comapeo/map-server', {
						with: { 'resolution-mode': 'import' },
					}).MapShareState,
					Error,
					CreateAndSendMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						import('@comapeo/map-server', {
							with: { 'resolution-mode': 'import' },
						}).MapShareState,
						Error,
						CreateAndSendMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					import('@comapeo/map-server', {
						with: { 'resolution-mode': 'import' },
					}).MapShareState,
					Error,
					CreateAndSendMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					import('@comapeo/map-server', {
						with: { 'resolution-mode': 'import' },
					}).MapShareState,
					Error,
					CreateAndSendMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						import('@comapeo/map-server', {
							with: { 'resolution-mode': 'import' },
						}).MapShareState,
						Error,
						CreateAndSendMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					import('@comapeo/map-server', {
						with: { 'resolution-mode': 'import' },
					}).MapShareState,
					Error,
					CreateAndSendMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					import('@comapeo/map-server', {
						with: { 'resolution-mode': 'import' },
					}).MapShareState,
					Error,
					CreateAndSendMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						import('@comapeo/map-server', {
							with: { 'resolution-mode': 'import' },
						}).MapShareState,
						Error,
						CreateAndSendMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					import('@comapeo/map-server', {
						with: { 'resolution-mode': 'import' },
					}).MapShareState,
					Error,
					CreateAndSendMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useCancelSentMapShare():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					CancelMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						CancelMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					CancelMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					void,
					Error,
					CancelMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						CancelMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					CancelMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					void,
					Error,
					CancelMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						CancelMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					CancelMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					void,
					Error,
					CancelMapShareOptions,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						CancelMapShareOptions,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					CancelMapShareOptions,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useSingleSentMapShare({
	shareId,
}: {
	shareId: string
}): SentMapShareState
