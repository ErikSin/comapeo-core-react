'use strict'
var __importDefault =
	(this && this.__importDefault) ||
	function (mod) {
		return mod && mod.__esModule ? mod : { default: mod }
	}
Object.defineProperty(exports, '__esModule', { value: true })
exports.InvalidStatusTransitionError =
	exports.MapShareCanceledError =
	exports.DeclineReason =
	exports.MapShareErrorCode =
		void 0
exports.getErrorCode = getErrorCode
exports.createReceivedMapSharesStore = createReceivedMapSharesStore
exports.createSentMapSharesStore = createSentMapSharesStore
const constants_js_1 = require('@comapeo/map-server/constants.js')
const errors_js_1 = require('@comapeo/map-server/errors.js')
const ensure_error_1 = __importDefault(require('ensure-error'))
const react_query_js_1 = require('./react-query.js')
// ============================================
// ACTION OPTIONS TYPES
// These are defined here so that VSCode tooltips work for the mutation
// functions - if the documentation comments are added inline for the store
// actions, they do not show for the mutate() function in hooks.
// ============================================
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
exports.MapShareErrorCode = {
	// --- Receiver mutation errors (thrown by receiver actions) ---
	/** Receiver: the sender canceled the share before the action could complete */
	MAP_SHARE_CANCELED: 'MAP_SHARE_CANCELED',
	/** Receiver/Sender: the action is not valid for the share's current status */
	INVALID_STATUS_TRANSITION: 'INVALID_STATUS_TRANSITION',
	/** Receiver/Sender: no map share with the given `shareId` exists in the store */
	MAP_SHARE_NOT_FOUND: 'MAP_SHARE_NOT_FOUND',
	/** Receiver: abort was called but no download is tracked for this share */
	DOWNLOAD_NOT_FOUND: 'DOWNLOAD_NOT_FOUND',
	// --- Receiver share state errors (in share.error.code) ---
	/** Receiver: the download failed due to a network, disk, or server error */
	DOWNLOAD_ERROR: 'DOWNLOAD_ERROR',
	/** Receiver: could not connect to the sender to notify them of the decline */
	DECLINE_CANNOT_CONNECT: 'DECLINE_CANNOT_CONNECT',
	// --- Sender share state errors (in share.error.code) ---
	/** Sender: cancel failed because the share is already in a final state on the server */
	CANCEL_SHARE_NOT_CANCELABLE: 'CANCEL_SHARE_NOT_CANCELABLE',
	// --- Common ---
	/** Receiver/Sender: fallback code when the original error has no specific code */
	UNKNOWN_ERROR: 'UNKNOWN_ERROR',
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
function getErrorCode(error) {
	if (
		error instanceof Error &&
		'code' in error &&
		typeof error.code === 'string'
	) {
		return error.code
	}
	return undefined
}
/** Known reasons for declining a map share */
exports.DeclineReason = {
	/** User explicitly rejected the map share */
	user_rejected: 'user_rejected',
	/** Device storage is full */
	storage_full: 'storage_full',
}
/**
 * Thrown when a receiver action (download, decline, or abort) is attempted on a
 * map share that has been canceled by the sender. Has `code: 'MAP_SHARE_CANCELED'`.
 */
class MapShareCanceledError extends Error {
	code = 'MAP_SHARE_CANCELED'
	constructor(shareId) {
		super(`Map share ${shareId} has been canceled by the sender`)
		this.name = 'MapShareCanceledError'
	}
}
exports.MapShareCanceledError = MapShareCanceledError
/**
 * Thrown when an action is attempted on a map share whose current status does
 * not allow the requested transition (e.g. declining a share that is already
 * downloading, or aborting a share that is still pending).
 * Has `code: 'INVALID_STATUS_TRANSITION'`.
 */
class InvalidStatusTransitionError extends Error {
	code = 'INVALID_STATUS_TRANSITION'
	constructor(current, next) {
		super(`Invalid status transition from ${current} to ${next}`)
		this.name = 'InvalidStatusTransitionError'
	}
}
exports.InvalidStatusTransitionError = InvalidStatusTransitionError
/**
 * This is like a mini zustand store. Keeping the map shares in an external
 * store avoids unnecessary re-renders of the entire app when map shares are
 * updated (e.g. if we kept the state in the context), and it avoids potential
 * tearing issues with concurrent rendering.
 *
 * This is the base store for both sent and received map shares, since they
 * share a lot of logic around managing the map shares and monitoring their
 * status.
 */
function createMapSharesStore({ mapServerApi }) {
	let mapShares = []
	const listeners = new Set()
	function update(shareId, stateUpdate) {
		const index = mapShares.findIndex((s) => s.shareId === shareId)
		const existing = mapShares[index]
		if (!existing) {
			throw new errors_js_1.errors.MAP_SHARE_NOT_FOUND(
				`Map share with id ${shareId} not found`,
			)
		}
		assertValidStatusTransition(existing.status, stateUpdate.status)
		mapShares[index] = { ...existing, ...stateUpdate }
		const isDownloadProgressUpdate =
			stateUpdate.status === 'downloading' && existing.status === 'downloading'
		// IMPORTANT: For download progress updates, the store state is mutated, so
		// maintains Object.is equality. This means that components listening to the
		// store state without a selector _will not update_ when download progress
		// updates. However, all other updates will result in a re-render, and using
		// a selector to listen to an individual map share will also update during
		// download progress.
		if (!isDownloadProgressUpdate) {
			mapShares = [...mapShares]
		}
		emit()
	}
	function add(mapShare) {
		mapShares = [...mapShares, mapShare]
		emit()
	}
	function get(shareId) {
		const mapShare = mapShares.find((share) => share.shareId === shareId)
		if (!mapShare) {
			throw new errors_js_1.errors.MAP_SHARE_NOT_FOUND(
				`Map share with id ${shareId} not found`,
			)
		}
		return mapShare
	}
	function handleError(shareId, cause) {
		const error = (0, ensure_error_1.default)(cause)
		const errorCode = 'code' in error ? String(error.code) : 'UNKNOWN_ERROR'
		try {
			update(shareId, {
				status: 'error',
				error: {
					message: error.message,
					code: errorCode,
				},
			})
		} catch (e) {
			// TODO: log errors with Sentry
			console.error(
				`Failed to update map share ${shareId} with error ${errorCode}:`,
				e,
			)
		}
	}
	async function monitor(mapShareId, path) {
		// TODO: add a timeout in case the download stalls and never completes
		return new Promise((resolve, reject) => {
			const es = mapServerApi.createEventSource({
				url: path,
				onMessage({ data }) {
					try {
						const stateUpdate = JSON.parse(data)
						update(mapShareId, stateUpdate)
						if (isFinalStatus(stateUpdate.status)) {
							es.close()
							resolve(stateUpdate)
						}
					} catch (e) {
						// NB: Don't handleError here - because we optimistically update the
						// status, some of the updates from the event source will throw for
						// being an invalid status transition, but we can just ignore those
						// errors.
						// TODO: Custom errors for status transitions, and only ignore those
						es.close()
						reject(e)
					}
				},
			})
		})
	}
	function emit() {
		listeners.forEach((l) => l())
	}
	return {
		subscribe(listener) {
			listeners.add(listener)
			return () => listeners.delete(listener)
		},
		getSnapshot() {
			return mapShares
		},
		update,
		add,
		get,
		handleError,
		monitor,
	}
}
/**
 * Store and actions for received map shares.
 */
function createReceivedMapSharesStore({
	clientApi,
	mapServerApi,
	queryClient,
}) {
	const { subscribe, getSnapshot, update, add, get, handleError, monitor } =
		createMapSharesStore({ mapServerApi })
	// Tracks downloads in progress so they can be aborted. Currently there is no
	// cleanup, but this is unlikely to be an issue in practice.
	const downloads = new Map()
	clientApi.on('map-share', (mapShare) => {
		add({ ...mapShare, status: 'pending' })
	})
	const actions = {
		async download({ shareId }) {
			const mapShare = get(shareId)
			// This path should be be impossible, because the map share only receives
			// status updates from the receiver after the download starts, but adding
			// for completeness, and the edge-case of the receiving trying to
			// download() a second time.
			if (mapShare.status === 'canceled') {
				throw new MapShareCanceledError(shareId)
			}
			update(shareId, { status: 'downloading', bytesDownloaded: 0 })
			try {
				const downloadIdPromise = mapServerApi
					.post(`downloads`, {
						json: {
							senderDeviceId: mapShare.senderDeviceId,
							shareId: mapShare.shareId,
							mapShareUrls: mapShare.mapShareUrls,
							estimatedSizeBytes: mapShare.estimatedSizeBytes,
						},
					})
					.json()
					.then(({ downloadId }) => downloadId)
				// Not strictly necessary, because the `await downloadIdPromise` in the
				// same tick below ensures that this is handled, but this protects
				// against a refactor which could add another async function between
				// setting the promise on the map and awaiting the downloadIdPromise,
				// which would result in an unhandled rejection without this.
				downloadIdPromise.catch(noop)
				downloads.set(shareId, downloadIdPromise)
				const downloadId = await downloadIdPromise
				monitor(shareId, `downloads/${downloadId}/events`)
					.then((stateUpdate) => {
						downloads.delete(shareId)
						// Invalidate map queries when download completes to trigger reload of map
						if (stateUpdate.status === 'completed') {
							return (0, react_query_js_1.invalidateMapQueries)(queryClient, {
								mapId: mapShare.mapId,
							})
						}
					})
					.catch(noop)
			} catch (e) {
				downloads.delete(shareId)
				handleError(shareId, e)
				throw e
			}
		},
		async decline({ shareId, reason }) {
			const mapShare = get(shareId)
			if (mapShare.status === 'canceled') {
				throw new MapShareCanceledError(shareId)
			}
			if (mapShare.status !== 'pending') {
				throw new InvalidStatusTransitionError(mapShare.status, 'declined')
			}
			try {
				await mapServerApi
					.post(`mapShares/${shareId}/decline`, {
						json: {
							senderDeviceId: mapShare.senderDeviceId,
							mapShareUrls: mapShare.mapShareUrls,
							reason,
						},
					})
					.json()
				update(shareId, { status: 'declined', reason })
			} catch (e) {
				const error = (0, ensure_error_1.default)(e)
				if ('code' in error && error.code === 'MAP_SHARE_CANCELED') {
					update(shareId, { status: 'canceled' })
					throw new MapShareCanceledError(shareId)
				}
				handleError(shareId, e)
				throw e
			}
		},
		async abort({ shareId }) {
			const mapShare = get(shareId)
			if (mapShare.status === 'canceled') {
				throw new MapShareCanceledError(shareId)
			}
			update(shareId, { status: 'aborted' })
			try {
				const downloadId = await downloads.get(shareId)
				if (!downloadId) {
					throw new errors_js_1.errors.DOWNLOAD_NOT_FOUND(
						`No download in progress for map share with id ${shareId}`,
					)
				}
				await mapServerApi.post(`downloads/${downloadId}/abort`)
			} catch (e) {
				handleError(shareId, e)
				throw e
			} finally {
				downloads.delete(shareId)
			}
		},
	}
	return {
		subscribe,
		getSnapshot,
		actions,
	}
}
/**
 * Store and actions for sent map share.
 */
function createSentMapSharesStore({ clientApi, mapServerApi }) {
	const { subscribe, getSnapshot, update, add, handleError, monitor } =
		createMapSharesStore({ mapServerApi })
	const actions = {
		async createAndSend({
			receiverDeviceId,
			mapId = constants_js_1.CUSTOM_MAP_ID,
		}) {
			const mapShare = await mapServerApi
				.post('mapShares', {
					json: { receiverDeviceId, mapId },
				})
				.json()
			try {
				await clientApi.sendMapShare(mapShare)
			} catch (e) {
				await mapServerApi.post(`mapShares/${mapShare.shareId}/cancel`)
				throw e
			}
			add(mapShare)
			monitor(mapShare.shareId, `mapShares/${mapShare.shareId}/events`).catch(
				noop,
			)
			return mapShare
		},
		async cancel({ shareId }) {
			update(shareId, { status: 'canceled' })
			try {
				await mapServerApi.post(`mapShares/${shareId}/cancel`)
			} catch (e) {
				handleError(shareId, e)
				throw e
			}
		},
	}
	return {
		subscribe,
		getSnapshot,
		actions,
	}
}
const allowedStatusTransitions = {
	pending: ['pending', 'downloading', 'declined', 'canceled', 'error'],
	downloading: ['downloading', 'aborted', 'completed', 'canceled', 'error'],
	completed: ['error'],
	canceled: ['error'],
	aborted: ['error'],
	declined: ['error'],
	error: ['error'],
}
/**
 * Asserts that the transition from current to next status is valid. Throws if
 * the transition is invalid.
 */
function assertValidStatusTransition(current, next) {
	if (!allowedStatusTransitions[current].includes(next)) {
		throw new InvalidStatusTransitionError(current, next)
	}
}
const finalStatuses = ['declined', 'canceled', 'aborted', 'completed', 'error']
/**
 * Returns true if the status is a final status, meaning that no further updates
 * should be expected for the map share.
 */
function isFinalStatus(status) {
	return finalStatuses.includes(status)
}
function noop() {}
