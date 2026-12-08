import { useQueryClient } from '@tanstack/react-query'
import { createContext, createElement, useEffect } from 'react'

import {
	getInvitesQueryKey,
	getJoinRequestsByIdQueryKey,
	getJoinRequestsQueryKey,
} from '../lib/react-query.js'

export const ClientApiContext = createContext(null)
/**
 * Create a context provider that holds a CoMapeo API client instance.
 *
 * @param opts.children React children node
 * @param opts.clientApi Client API instance
 *
 */
export function ClientApiProvider({ children, clientApi }) {
	const queryClient = useQueryClient()
	useEffect(() => {
		function handleInviteEvent() {
			queryClient.invalidateQueries({ queryKey: getInvitesQueryKey() })
		}
		clientApi.invite.addListener('invite-received', handleInviteEvent)
		clientApi.invite.addListener('invite-updated', handleInviteEvent)
		function handleJoinRequestUpdateEvent(updatedJoinRequest) {
			queryClient.invalidateQueries({
				queryKey: getJoinRequestsQueryKey(),
				exact: true,
			})
			queryClient.invalidateQueries({
				queryKey: getJoinRequestsByIdQueryKey({
					inviteId: updatedJoinRequest.inviteId,
				}),
			})
		}
		clientApi.inviteLinks.addListener(
			'join-request-update',
			handleJoinRequestUpdateEvent,
		)
		return () => {
			clientApi.invite.removeListener('invite-received', handleInviteEvent)
			clientApi.invite.removeListener('invite-updated', handleInviteEvent)
			clientApi.inviteLinks.removeListener(
				'join-request-update',
				handleJoinRequestUpdateEvent,
			)
		}
	}, [clientApi, queryClient])
	return createElement(
		ClientApiContext.Provider,
		{ value: clientApi },
		children,
	)
}
