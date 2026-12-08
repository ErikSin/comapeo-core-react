'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.useManyInvites = useManyInvites
exports.useSingleInvite = useSingleInvite
exports.useAcceptInvite = useAcceptInvite
exports.useRejectInvite = useRejectInvite
exports.useSendInvite = useSendInvite
exports.useRequestCancelInvite = useRequestCancelInvite
exports.useManyJoinRequests = useManyJoinRequests
exports.useSingleJoinRequest = useSingleJoinRequest
exports.useCreateJoinRequest = useCreateJoinRequest
exports.useCancelJoinRequest = useCancelJoinRequest
const react_query_1 = require('@tanstack/react-query')
const react_query_js_1 = require('../lib/react-query.js')
const client_js_1 = require('./client.js')
const projects_js_1 = require('./projects.js')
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
function useManyInvites() {
	const clientApi = (0, client_js_1.useClientApi)()
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getInvitesQueryKey)(),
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
function useSingleInvite({ inviteId }) {
	const clientApi = (0, client_js_1.useClientApi)()
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getInvitesByIdQueryKey)({ inviteId }),
		queryFn: async () => {
			return clientApi.invite.getById(inviteId)
		},
	})
	return { data, error, isRefetching }
}
/**
 * Accept an invite that has been received.
 */
function useAcceptInvite() {
	const queryClient = (0, react_query_1.useQueryClient)()
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ inviteId }) => {
				return clientApi.invite.accept({ inviteId })
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getInvitesQueryKey)(),
				})
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getProjectsQueryKey)(),
				})
			},
		}),
	)
}
/**
 * Reject an invite that has been received.
 */
function useRejectInvite() {
	const queryClient = (0, react_query_1.useQueryClient)()
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ inviteId }) => {
				return clientApi.invite.reject({ inviteId })
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getInvitesQueryKey)(),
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
function useSendInvite({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = (0, projects_js_1.useSingleProject)({
		projectId,
	})
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ deviceId, ...role }) => {
				return projectApi.$member.invite(deviceId, role)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getInvitesQueryKey)(),
				})
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getMembersQueryKey)({ projectId }),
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
function useRequestCancelInvite({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = (0, projects_js_1.useSingleProject)({
		projectId,
	})
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ deviceId }) => {
				return projectApi.$member.requestCancelInvite(deviceId)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getInvitesQueryKey)(),
				})
			},
		}),
	)
}
/**
 * Get all join requests. This includes failed and completed requests throughout the lifetime of the corresponding session in core.
 */
function useManyJoinRequests() {
	const clientApi = (0, client_js_1.useClientApi)()
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getJoinRequestsQueryKey)(),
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
function useSingleJoinRequest({ inviteId }) {
	const clientApi = (0, client_js_1.useClientApi)()
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getJoinRequestsByIdQueryKey)({ inviteId }),
		queryFn: async () => {
			return clientApi.inviteLinks.getJoinRequestById(inviteId)
		},
	})
	return { data, error, isRefetching }
}
/**
 * Create a join request for a received invite.
 */
function useCreateJoinRequest() {
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ url, timeout }) => {
				// Have to avoid passing `undefined` explicitly
				// See https://github.com/digidem/rpc-reflector/issues/21
				return timeout === undefined
					? clientApi.inviteLinks.createJoinRequest(url)
					: clientApi.inviteLinks.createJoinRequest(url, { timeout })
			},
			onSuccess: async (_data, _variables, _onMutateResult, context) => {
				context.client.invalidateQueries({
					queryKey: (0, react_query_js_1.getJoinRequestsQueryKey)(),
				})
			},
		}),
	)
}
/**
 * Cancel a join request that has been created for a received invite.
 */
function useCancelJoinRequest() {
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ inviteId }) => {
				return clientApi.inviteLinks.cancelJoinRequest(inviteId)
			},
			onSuccess: async (_data, variables, _onMutateResult, context) => {
				context.client.invalidateQueries({
					queryKey: (0, react_query_js_1.getJoinRequestsQueryKey)(),
					exact: true,
				})
				context.client.invalidateQueries({
					queryKey: (0, react_query_js_1.getJoinRequestsByIdQueryKey)({
						inviteId: variables.inviteId,
					}),
				})
			},
		}),
	)
}
