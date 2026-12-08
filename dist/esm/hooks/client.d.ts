import type { DeviceInfo } from '@comapeo/core/schema.js'
import type { ComapeoCoreClientApi } from '@comapeo/ipc'
import { type UseSuspenseQueryResult } from '@tanstack/react-query'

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
export declare function useClientApi(): ComapeoCoreClientApi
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
export declare function useOwnDeviceInfo(): Pick<
	UseSuspenseQueryResult<
		Awaited<ReturnType<ComapeoCoreClientApi['getDeviceInfo']>>
	>,
	'data' | 'error' | 'isRefetching'
>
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
export declare function useIsArchiveDevice(): {
	data: boolean
	error: Error | null
	isRefetching: boolean
}
/**
 * Update the device info for the current device.
 */
export declare function useSetOwnDeviceInfo():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					{
						name: string
						deviceType: DeviceInfo['deviceType']
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							name: string
							deviceType: DeviceInfo['deviceType']
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						name: string
						deviceType: DeviceInfo['deviceType']
					},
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
					{
						name: string
						deviceType: DeviceInfo['deviceType']
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							name: string
							deviceType: DeviceInfo['deviceType']
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						name: string
						deviceType: DeviceInfo['deviceType']
					},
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
					{
						name: string
						deviceType: DeviceInfo['deviceType']
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							name: string
							deviceType: DeviceInfo['deviceType']
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						name: string
						deviceType: DeviceInfo['deviceType']
					},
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
					{
						name: string
						deviceType: DeviceInfo['deviceType']
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							name: string
							deviceType: DeviceInfo['deviceType']
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						name: string
						deviceType: DeviceInfo['deviceType']
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Set or unset the current device as an archive device.
 */
export declare function useSetIsArchiveDevice():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					{
						isArchiveDevice: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							isArchiveDevice: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						isArchiveDevice: boolean
					},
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
					{
						isArchiveDevice: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							isArchiveDevice: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						isArchiveDevice: boolean
					},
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
					{
						isArchiveDevice: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							isArchiveDevice: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						isArchiveDevice: boolean
					},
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
					{
						isArchiveDevice: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							isArchiveDevice: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						isArchiveDevice: boolean
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
