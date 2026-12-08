'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.ClientApiContext = void 0
exports.ClientApiProvider = ClientApiProvider
const react_query_1 = require('@tanstack/react-query')
const react_1 = require('react')
const react_query_js_1 = require('../lib/react-query.js')
exports.ClientApiContext = (0, react_1.createContext)(null)
/**
 * Create a context provider that holds a CoMapeo API client instance.
 *
 * @param opts.children React children node
 * @param opts.clientApi Client API instance
 *
 */
function ClientApiProvider({ children, clientApi }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	;(0, react_1.useEffect)(() => {
		function handleInviteEvent() {
			queryClient.invalidateQueries({
				queryKey: (0, react_query_js_1.getInvitesQueryKey)(),
			})
		}
		clientApi.invite.addListener('invite-received', handleInviteEvent)
		clientApi.invite.addListener('invite-updated', handleInviteEvent)
		function handleJoinRequestUpdateEvent(updatedJoinRequest) {
			queryClient.invalidateQueries({
				queryKey: (0, react_query_js_1.getJoinRequestsQueryKey)(),
				exact: true,
			})
			queryClient.invalidateQueries({
				queryKey: (0, react_query_js_1.getJoinRequestsByIdQueryKey)({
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
	return (0, react_1.createElement)(
		exports.ClientApiContext.Provider,
		{ value: clientApi },
		children,
	)
}
