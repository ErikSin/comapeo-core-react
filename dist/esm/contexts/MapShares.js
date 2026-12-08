import {
	createContext,
	createElement,
	useCallback,
	useContext,
	useMemo,
	useSyncExternalStore,
} from 'react'

import {
	createReceivedMapSharesStore,
	createSentMapSharesStore,
} from '../lib/map-shares-stores.js'

/**
 * @internal
 */
export const ReceivedMapSharesContext = createContext(null)
/**
 * @internal
 */
export const SentMapSharesContext = createContext(null)
/**
 * @internal
 */
export function ReceivedMapSharesProvider({
	children,
	clientApi,
	mapServerApi,
	queryClient,
}) {
	const mapSharesStore = useMemo(
		() =>
			createReceivedMapSharesStore({ clientApi, mapServerApi, queryClient }),
		[clientApi, mapServerApi, queryClient],
	)
	return createElement(
		ReceivedMapSharesContext.Provider,
		{ value: mapSharesStore },
		children,
	)
}
/**
 * @internal
 */
export function SentMapSharesProvider({ children, clientApi, mapServerApi }) {
	const mapSharesStore = useMemo(
		() => createSentMapSharesStore({ clientApi, mapServerApi }),
		[clientApi, mapServerApi],
	)
	return createElement(
		SentMapSharesContext.Provider,
		{ value: mapSharesStore },
		children,
	)
}
const identity = (arg) => arg
/**
 * Internal hook to get the MapSharesStore from context.
 */
function useMapSharesActions(context) {
	const store = useContext(context)
	if (!store) {
		throw new Error('useMapSharesActions must be used within MapSharesProvider')
	}
	return store.actions
}
function useMapSharesState(context, selector = identity) {
	const store = useContext(context)
	if (!store) {
		throw new Error('useMapSharesState must be used within MapSharesProvider')
	}
	return useSyncExternalStore(
		store.subscribe,
		useCallback(
			// Casting here because of TS not resolving generic conditional types correctly
			() => selector(store.getSnapshot()),
			[selector, store],
		),
	)
}
/**
 * @internal
 */
export function useReceivedMapSharesActions() {
	return useMapSharesActions(ReceivedMapSharesContext)
}
export function useReceivedMapSharesState(selector) {
	return useMapSharesState(ReceivedMapSharesContext, selector)
}
/**
 * @internal
 */
export function useSentMapSharesActions() {
	return useMapSharesActions(SentMapSharesContext)
}
/**
 * @internal
 */
export function useSentMapSharesState(selector) {
	return useMapSharesState(SentMapSharesContext, selector)
}
