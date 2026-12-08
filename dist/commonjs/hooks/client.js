'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.useClientApi = useClientApi
exports.useOwnDeviceInfo = useOwnDeviceInfo
exports.useIsArchiveDevice = useIsArchiveDevice
exports.useSetOwnDeviceInfo = useSetOwnDeviceInfo
exports.useSetIsArchiveDevice = useSetIsArchiveDevice
const react_query_1 = require('@tanstack/react-query')
const react_1 = require('react')
const ClientApi_js_1 = require('../contexts/ClientApi.js')
const react_query_js_1 = require('../lib/react-query.js')
/**
 * Access a client API instance. If a ClientApiContext provider is not
 * set up, it will throw an error.
 *
 * @returns Client API instance
 *
 * @example
 * ```tsx
 * function ClientExample() {
 *   return (
 *     // Creation of clientApi omitted for brevity
 *     <ClientApiContext.Provider clientApi={clientApi}>
 *       <ComponentThatUsesClient />
 *     </ClientApiContext.Provider>
 *   )
 * }
 *
 * function ComponentThatUsesClient() {
 *   const clientApi = useClientApi()
 *
 *   // Rest omitted for brevity.
 * }
 * ```
 *
 */
function useClientApi() {
	const clientApi = (0, react_1.useContext)(ClientApi_js_1.ClientApiContext)
	if (!clientApi) {
		throw new Error(
			'No client API set. Make sure you set up the ClientApiContext provider properly',
		)
	}
	return clientApi
}
/**
 * Retrieve info about the current device.
 *
 * @example
 * ```tsx
 * function DeviceInfoExample() {
 *   const { data } = useDeviceInfo()
 * }
 * ```
 */
function useOwnDeviceInfo() {
	const clientApi = useClientApi()
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getDeviceInfoQueryKey)(),
		queryFn: async () => {
			return clientApi.getDeviceInfo()
		},
	})
	return { data, error, isRefetching }
}
/**
 * Retrieve whether the current device is an archive device or not.
 *
 * @example
 * ```tsx
 * function IsArchiveDeviceExample() {
 *   const { data } = useIsArchiveDevice()
 * }
 * ```
 */
function useIsArchiveDevice() {
	const clientApi = useClientApi()
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getIsArchiveDeviceQueryKey)(),
		queryFn: async () => {
			return clientApi.getIsArchiveDevice()
		},
	})
	return { data, error, isRefetching }
}
/**
 * Update the device info for the current device.
 */
function useSetOwnDeviceInfo() {
	const queryClient = (0, react_query_1.useQueryClient)()
	const clientApi = useClientApi()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ name, deviceType }) => {
				return clientApi.setDeviceInfo({ name, deviceType })
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getDeviceInfoQueryKey)(),
				})
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getProjectsQueryKey)(),
				})
			},
		}),
	)
}
/**
 * Set or unset the current device as an archive device.
 */
function useSetIsArchiveDevice() {
	const queryClient = (0, react_query_1.useQueryClient)()
	const clientApi = useClientApi()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ isArchiveDevice }) => {
				return clientApi.setIsArchiveDevice(isArchiveDevice)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getIsArchiveDeviceQueryKey)(),
				})
			},
		}),
	)
}
