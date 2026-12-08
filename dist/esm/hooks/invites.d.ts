import type { InviteApi, InviteLinkJoiner, MemberApi } from '@comapeo/core'
import {
	type UseMutationResult,
	type UseSuspenseQueryResult,
} from '@tanstack/react-query'

import { type FilteredMutationResult } from '../lib/react-query.js'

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
export declare function useManyInvites(): Pick<
	UseSuspenseQueryResult<Array<InviteApi.Invite>>,
	'data' | 'error' | 'isRefetching'
>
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
export declare function useSingleInvite({
	inviteId,
}: {
	inviteId: string
}): Pick<
	UseSuspenseQueryResult<InviteApi.Invite>,
	'data' | 'error' | 'isRefetching'
>
/**
 * Accept an invite that has been received.
 */
export declare function useAcceptInvite():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					string,
					Error,
					{
						inviteId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							inviteId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						inviteId: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					string,
					Error,
					{
						inviteId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							inviteId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						inviteId: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					string,
					Error,
					{
						inviteId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							inviteId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						inviteId: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					string,
					Error,
					{
						inviteId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							inviteId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						inviteId: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Reject an invite that has been received.
 */
export declare function useRejectInvite():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					{
						inviteId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							inviteId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						inviteId: string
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
						inviteId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							inviteId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						inviteId: string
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
						inviteId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							inviteId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						inviteId: string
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
						inviteId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							inviteId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						inviteId: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Send an invite for a project.
 *
 * @param opts.projectId Public ID of project to send the invite on behalf of.
 */
export declare function useSendInvite({
	projectId,
}: {
	projectId: string
}): FilteredMutationResult<
	UseMutationResult<
		MemberApi.InviteDecision,
		Error,
		{
			deviceId: string
			roleDescription?: string
			roleId: MemberApi.RoleIdForNewInvite
			roleName?: string
		}
	>
>
/**
 * Request a cancellation of an invite sent to another device.
 *
 * @param opts.projectId Public ID of project to request the invite cancellation for.
 */
export declare function useRequestCancelInvite({
	projectId,
}: {
	projectId: string
}):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					{
						deviceId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						deviceId: string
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
						deviceId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						deviceId: string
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
						deviceId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						deviceId: string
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
						deviceId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						deviceId: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Get all join requests. This includes failed and completed requests throughout the lifetime of the corresponding session in core.
 */
export declare function useManyJoinRequests(): Pick<
	UseSuspenseQueryResult<Array<InviteLinkJoiner.JoinRequest>>,
	'data' | 'error' | 'isRefetching'
>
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
export declare function useSingleJoinRequest({
	inviteId,
}: {
	inviteId: string
}): Pick<
	UseSuspenseQueryResult<InviteLinkJoiner.JoinRequest>,
	'data' | 'error' | 'isRefetching'
>
/**
 * Create a join request for a received invite.
 */
export declare function useCreateJoinRequest(): FilteredMutationResult<
	UseMutationResult<
		InviteLinkJoiner.JoinRequest,
		Error,
		{
			/** URL for the received invite link. */
			url: string
			/** Connection timeout in ms.  */
			timeout?: number
		}
	>
>
/**
 * Cancel a join request that has been created for a received invite.
 */
export declare function useCancelJoinRequest(): FilteredMutationResult<
	UseMutationResult<
		void,
		Error,
		{
			/** ID of invite to cancel request for. */
			inviteId: string
		}
	>
>
