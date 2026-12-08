'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.SentMapSharesContext = exports.ReceivedMapSharesContext = void 0
exports.ReceivedMapSharesProvider = ReceivedMapSharesProvider
exports.SentMapSharesProvider = SentMapSharesProvider
exports.useReceivedMapSharesActions = useReceivedMapSharesActions
exports.useReceivedMapSharesState = useReceivedMapSharesState
exports.useSentMapSharesActions = useSentMapSharesActions
exports.useSentMapSharesState = useSentMapSharesState
const react_1 = require('react')
const map_shares_stores_js_1 = require('../lib/map-shares-stores.js')
/**
 * @internal
 */
exports.ReceivedMapSharesContext = (0, react_1.createContext)(null)
/**
 * @internal
 */
exports.SentMapSharesContext = (0, react_1.createContext)(null)
/**
 * @internal
 */
function ReceivedMapSharesProvider({
	children,
	clientApi,
	mapServerApi,
	queryClient,
}) {
	const mapSharesStore = (0, react_1.useMemo)(
		() =>
			(0, map_shares_stores_js_1.createReceivedMapSharesStore)({
				clientApi,
				mapServerApi,
				queryClient,
			}),
		[clientApi, mapServerApi, queryClient],
	)
	return (0, react_1.createElement)(
		exports.ReceivedMapSharesContext.Provider,
		{ value: mapSharesStore },
		children,
	)
}
/**
 * @internal
 */
function SentMapSharesProvider({ children, clientApi, mapServerApi }) {
	const mapSharesStore = (0, react_1.useMemo)(
		() =>
			(0, map_shares_stores_js_1.createSentMapSharesStore)({
				clientApi,
				mapServerApi,
			}),
		[clientApi, mapServerApi],
	)
	return (0, react_1.createElement)(
		exports.SentMapSharesContext.Provider,
		{ value: mapSharesStore },
		children,
	)
}
const identity = (arg) => arg
/**
 * Internal hook to get the MapSharesStore from context.
 */
function useMapSharesActions(context) {
	const store = (0, react_1.useContext)(context)
	if (!store) {
		throw new Error('useMapSharesActions must be used within MapSharesProvider')
	}
	return store.actions
}
function useMapSharesState(context, selector = identity) {
	const store = (0, react_1.useContext)(context)
	if (!store) {
		throw new Error('useMapSharesState must be used within MapSharesProvider')
	}
	return (0, react_1.useSyncExternalStore)(
		store.subscribe,
		(0, react_1.useCallback)(
			// Casting here because of TS not resolving generic conditional types correctly
			() => selector(store.getSnapshot()),
			[selector, store],
		),
	)
}
/**
 * @internal
 */
function useReceivedMapSharesActions() {
	return useMapSharesActions(exports.ReceivedMapSharesContext)
}
function useReceivedMapSharesState(selector) {
	return useMapSharesState(exports.ReceivedMapSharesContext, selector)
}
/**
 * @internal
 */
function useSentMapSharesActions() {
	return useMapSharesActions(exports.SentMapSharesContext)
}
/**
 * @internal
 */
function useSentMapSharesState(selector) {
	return useMapSharesState(exports.SentMapSharesContext, selector)
}
