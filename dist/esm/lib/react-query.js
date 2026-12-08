import { DEFAULT_MAP_ID } from '@comapeo/map-server/constants.js'

// #region Shared
const ROOT_QUERY_KEY = '@comapeo/core-react'
// Since the API is running locally, queries should run regardless of network
// status, and should not be retried. In React Native the API consumer would
// have to manually set the network mode, but we still should keep these options
// to avoid surprises. Not using the queryClient `defaultOptions` because the API
// consumer might also use the same queryClient for network queries
export function baseQueryOptions() {
	return {
		networkMode: 'always',
		retry: false,
	}
}
export function baseMutationOptions() {
	return {
		networkMode: 'always',
		retry: false,
	}
}
const PICKED_MUTATION_RESULT_KEYS = [
	'error',
	'mutate',
	'mutateAsync',
	'reset',
	'status',
]
/**
 * Filters a `UseMutationResult` to only include a subset of its keys, and uses
 * `DistributedPick` to preserve the discriminated union types of the mutation
 * result based on the `status` property.
 */
export function filterMutationResult(mutationResult) {
	const filteredResult = {}
	for (const key of PICKED_MUTATION_RESULT_KEYS) {
		filteredResult[key] = mutationResult[key]
	}
	return filteredResult
}
const PICKED_QUERY_RESULT_KEYS = ['data', 'error', 'isRefetching', 'status']
export function filterQueryResult(queryResult) {
	const filteredResult = {}
	for (const key of PICKED_QUERY_RESULT_KEYS) {
		filteredResult[key] = queryResult[key]
	}
	return filteredResult
}
// #endregion
// #region Client
function getClientQueryKey() {
	return [ROOT_QUERY_KEY, 'client']
}
export function getDeviceInfoQueryKey() {
	return [...getClientQueryKey(), 'device_info']
}
export function getIsArchiveDeviceQueryKey() {
	return [...getClientQueryKey(), 'is_archive_device']
}
// #endregion
// #region Invites
export function getInvitesQueryKey() {
	return [ROOT_QUERY_KEY, 'invites']
}
export function getInvitesByIdQueryKey({ inviteId }) {
	return [ROOT_QUERY_KEY, 'invites', { inviteId }]
}
export function getJoinRequestsQueryKey() {
	return [ROOT_QUERY_KEY, 'join-requests']
}
export function getJoinRequestsByIdQueryKey({ inviteId }) {
	return [ROOT_QUERY_KEY, 'join-requests', { inviteId }]
}
// #endregion
// #region Maps
const MAPS_ROOT_QUERY_KEY = [ROOT_QUERY_KEY, 'maps']
export function getMapQueryKey({ mapId }) {
	return [...MAPS_ROOT_QUERY_KEY, mapId]
}
export function getMapInfoQueryKey({ mapId }) {
	return [...getMapQueryKey({ mapId }), 'info']
}
export function getStyleJsonUrlQueryKey({ mapId }) {
	return [...getMapQueryKey({ mapId }), 'stylejson_url']
}
/**
 * Invalidate queries for this map and the default map (which internally
 * redirects to custom) so that they will be refetched with the new map data.
 */
export async function invalidateMapQueries(queryClient, { mapId }) {
	await Promise.all([
		queryClient.invalidateQueries({
			queryKey: getMapQueryKey({ mapId }),
		}),
		queryClient.invalidateQueries({
			queryKey: getMapQueryKey({ mapId: DEFAULT_MAP_ID }),
		}),
	])
}
// #endregion
// #region Projects
export function getProjectsQueryKey() {
	return [ROOT_QUERY_KEY, 'projects']
}
export function getProjectByIdQueryKey({ projectId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId]
}
export function getProjectSettingsQueryKey({ projectId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, 'project_settings']
}
export function getProjectRoleQueryKey({ projectId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, 'role']
}
export function getMembersQueryKey({ projectId, includeLeft }) {
	return includeLeft === undefined
		? [ROOT_QUERY_KEY, 'projects', projectId, 'members']
		: [ROOT_QUERY_KEY, 'projects', projectId, 'members', { includeLeft }]
}
export function getMemberByIdQueryKey({ projectId, deviceId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, 'members', deviceId]
}
export function getInviteLinksQueryKey({ projectId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, 'invite-links']
}
export function getDocumentCreatedByQueryKey({ projectId, originalVersionId }) {
	return [
		ROOT_QUERY_KEY,
		'projects',
		projectId,
		'document_created_by',
		originalVersionId,
	]
}
/**
 * We call this within a project hook, because that's the only place the API is
 * exposed right now, but it is the same for all projects, so no need for
 * scoping the query key to the project
 */
export function getMediaServerOriginQueryKey() {
	return [ROOT_QUERY_KEY, 'media_server_origin']
}
// #endregion
// #region Documents
export function getDocumentsQueryKey({ projectId, docType }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, docType]
}
export function getManyDocumentsQueryKey({
	projectId,
	docType,
	includeDeleted,
	lang,
}) {
	return [
		ROOT_QUERY_KEY,
		'projects',
		projectId,
		docType,
		{ includeDeleted, lang },
	]
}
export function getDocumentByDocIdQueryKey({
	projectId,
	docType,
	docId,
	lang,
}) {
	return [ROOT_QUERY_KEY, 'projects', projectId, docType, docId, { lang }]
}
export function getDocumentByVersionIdQueryKey({
	projectId,
	docType,
	versionId,
	lang,
}) {
	return [ROOT_QUERY_KEY, 'projects', projectId, docType, versionId, { lang }]
}
// #endregion
