import {
	useMutation,
	useQueryClient,
	useSuspenseQuery,
} from '@tanstack/react-query'

import {
	baseMutationOptions,
	baseQueryOptions,
	filterMutationResult,
	getInvitesByIdQueryKey,
	getInvitesQueryKey,
	getJoinRequestsByIdQueryKey,
	getJoinRequestsQueryKey,
	getMembersQueryKey,
	getProjectsQueryKey,
} from '../lib/react-query.js'
import { useClientApi } from './client.js'
import { useSingleProject } from './projects.js'

/**
 * Get all invites that the device has received.
 *
 * @example
 * ```ts
 * function Example() {
 *   const { data } = useManyInvites()
 * }
 * ```
 */
export function useManyInvites() {
	const clientApi = useClientApi()
	const { data, error, isRefetching } = useSuspenseQuery({
		...baseQueryOptions(),
		queryKey: getInvitesQueryKey(),
		queryFn: async () => {
			return clientApi.invite.getMany()
		},
	})
	return { data, error, isRefetching }
}
/**
 * Get a single invite based on its ID.
 *
 * @param opts.inviteId ID of invite
 *
 * @example
 * ```ts
 * function Example() {
 *   const { data } = useSingleInvite({ inviteId: '...' })
 * }
 * ```
 */
export function useSingleInvite({ inviteId }) {
	const clientApi = useClientApi()
	const { data, error, isRefetching } = useSuspenseQuery({
		...baseQueryOptions(),
		queryKey: getInvitesByIdQueryKey({ inviteId }),
		queryFn: async () => {
			return clientApi.invite.getById(inviteId)
		},
	})
	return { data, error, isRefetching }
}
/**
 * Accept an invite that has been received.
 */
export function useAcceptInvite() {
	const queryClient = useQueryClient()
	const clientApi = useClientApi()
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ inviteId }) => {
				return clientApi.invite.accept({ inviteId })
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getInvitesQueryKey(),
				})
				queryClient.invalidateQueries({
					queryKey: getProjectsQueryKey(),
				})
			},
		}),
	)
}
/**
 * Reject an invite that has been received.
 */
export function useRejectInvite() {
	const queryClient = useQueryClient()
	const clientApi = useClientApi()
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ inviteId }) => {
				return clientApi.invite.reject({ inviteId })
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getInvitesQueryKey(),
				})
			},
		}),
	)
}
/**
 * Send an invite for a project.
 *
 * @param opts.projectId Public ID of project to send the invite on behalf of.
 */
export function useSendInvite({ projectId }) {
	const queryClient = useQueryClient()
	const { data: projectApi } = useSingleProject({ projectId })
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ deviceId, ...role }) => {
				return projectApi.$member.invite(deviceId, role)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getInvitesQueryKey(),
				})
				queryClient.invalidateQueries({
					queryKey: getMembersQueryKey({ projectId }),
				})
			},
		}),
	)
}
/**
 * Request a cancellation of an invite sent to another device.
 *
 * @param opts.projectId Public ID of project to request the invite cancellation for.
 */
export function useRequestCancelInvite({ projectId }) {
	const queryClient = useQueryClient()
	const { data: projectApi } = useSingleProject({ projectId })
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ deviceId }) => {
				return projectApi.$member.requestCancelInvite(deviceId)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getInvitesQueryKey(),
				})
			},
		}),
	)
}
/**
 * Get all join requests. This includes failed and completed requests throughout the lifetime of the corresponding session in core.
 */
export function useManyJoinRequests() {
	const clientApi = useClientApi()
	const { data, error, isRefetching } = useSuspenseQuery({
		...baseQueryOptions(),
		queryKey: getJoinRequestsQueryKey(),
		queryFn: async () => {
			return clientApi.inviteLinks.getJoinRequests()
		},
	})
	return { data, error, isRefetching }
}
/**
 * Get a specific join request.
 *
 * If the join request is not available when the consuming component mounts, it will trigger the closest error boundary.
 * Updates from the '`join-request-update`' event are reflected in the `data` field.
 * Updates that indicate failure are represented by `data.status` and `data.error`, not the top-level error field from the hook's return value.
 *
 * @param opts.inviteId ID of relevant invite.
 *
 * @example
 * ```ts
 * function ErrorExample({ inviteId }) {
 *   const joinRequestQuery = useSingleJoinRequest({ inviteId })
 *
 *   if (joinRequestQuery.data.status === 'failed') {
 *     // Handle failure state based on updates happening in the background.
 *   }
 * }
 * ```
 */
export function useSingleJoinRequest({ inviteId }) {
	const clientApi = useClientApi()
	const { data, error, isRefetching } = useSuspenseQuery({
		...baseQueryOptions(),
		queryKey: getJoinRequestsByIdQueryKey({ inviteId }),
		queryFn: async () => {
			return clientApi.inviteLinks.getJoinRequestById(inviteId)
		},
	})
	return { data, error, isRefetching }
}
/**
 * Create a join request for a received invite.
 */
export function useCreateJoinRequest() {
	const clientApi = useClientApi()
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ url, timeout }) => {
				// Have to avoid passing `undefined` explicitly
				// See https://github.com/digidem/rpc-reflector/issues/21
				return timeout === undefined
					? clientApi.inviteLinks.createJoinRequest(url)
					: clientApi.inviteLinks.createJoinRequest(url, { timeout })
			},
			onSuccess: async (_data, _variables, _onMutateResult, context) => {
				context.client.invalidateQueries({
					queryKey: getJoinRequestsQueryKey(),
				})
			},
		}),
	)
}
/**
 * Cancel a join request that has been created for a received invite.
 */
export function useCancelJoinRequest() {
	const clientApi = useClientApi()
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ inviteId }) => {
				return clientApi.inviteLinks.cancelJoinRequest(inviteId)
			},
			onSuccess: async (_data, variables, _onMutateResult, context) => {
				context.client.invalidateQueries({
					queryKey: getJoinRequestsQueryKey(),
					exact: true,
				})
				context.client.invalidateQueries({
					queryKey: getJoinRequestsByIdQueryKey({
						inviteId: variables.inviteId,
					}),
				})
			},
		}),
	)
}
