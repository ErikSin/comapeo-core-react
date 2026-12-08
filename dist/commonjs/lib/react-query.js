'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.baseQueryOptions = baseQueryOptions
exports.baseMutationOptions = baseMutationOptions
exports.filterMutationResult = filterMutationResult
exports.filterQueryResult = filterQueryResult
exports.getDeviceInfoQueryKey = getDeviceInfoQueryKey
exports.getIsArchiveDeviceQueryKey = getIsArchiveDeviceQueryKey
exports.getInvitesQueryKey = getInvitesQueryKey
exports.getInvitesByIdQueryKey = getInvitesByIdQueryKey
exports.getJoinRequestsQueryKey = getJoinRequestsQueryKey
exports.getJoinRequestsByIdQueryKey = getJoinRequestsByIdQueryKey
exports.getMapQueryKey = getMapQueryKey
exports.getMapInfoQueryKey = getMapInfoQueryKey
exports.getStyleJsonUrlQueryKey = getStyleJsonUrlQueryKey
exports.invalidateMapQueries = invalidateMapQueries
exports.getProjectsQueryKey = getProjectsQueryKey
exports.getProjectByIdQueryKey = getProjectByIdQueryKey
exports.getProjectSettingsQueryKey = getProjectSettingsQueryKey
exports.getProjectRoleQueryKey = getProjectRoleQueryKey
exports.getMembersQueryKey = getMembersQueryKey
exports.getMemberByIdQueryKey = getMemberByIdQueryKey
exports.getInviteLinksQueryKey = getInviteLinksQueryKey
exports.getDocumentCreatedByQueryKey = getDocumentCreatedByQueryKey
exports.getMediaServerOriginQueryKey = getMediaServerOriginQueryKey
exports.getDocumentsQueryKey = getDocumentsQueryKey
exports.getManyDocumentsQueryKey = getManyDocumentsQueryKey
exports.getDocumentByDocIdQueryKey = getDocumentByDocIdQueryKey
exports.getDocumentByVersionIdQueryKey = getDocumentByVersionIdQueryKey
const constants_js_1 = require('@comapeo/map-server/constants.js')
// #region Shared
const ROOT_QUERY_KEY = '@comapeo/core-react'
// Since the API is running locally, queries should run regardless of network
// status, and should not be retried. In React Native the API consumer would
// have to manually set the network mode, but we still should keep these options
// to avoid surprises. Not using the queryClient `defaultOptions` because the API
// consumer might also use the same queryClient for network queries
function baseQueryOptions() {
	return {
		networkMode: 'always',
		retry: false,
	}
}
function baseMutationOptions() {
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
function filterMutationResult(mutationResult) {
	const filteredResult = {}
	for (const key of PICKED_MUTATION_RESULT_KEYS) {
		filteredResult[key] = mutationResult[key]
	}
	return filteredResult
}
const PICKED_QUERY_RESULT_KEYS = ['data', 'error', 'isRefetching', 'status']
function filterQueryResult(queryResult) {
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
function getDeviceInfoQueryKey() {
	return [...getClientQueryKey(), 'device_info']
}
function getIsArchiveDeviceQueryKey() {
	return [...getClientQueryKey(), 'is_archive_device']
}
// #endregion
// #region Invites
function getInvitesQueryKey() {
	return [ROOT_QUERY_KEY, 'invites']
}
function getInvitesByIdQueryKey({ inviteId }) {
	return [ROOT_QUERY_KEY, 'invites', { inviteId }]
}
function getJoinRequestsQueryKey() {
	return [ROOT_QUERY_KEY, 'join-requests']
}
function getJoinRequestsByIdQueryKey({ inviteId }) {
	return [ROOT_QUERY_KEY, 'join-requests', { inviteId }]
}
// #endregion
// #region Maps
const MAPS_ROOT_QUERY_KEY = [ROOT_QUERY_KEY, 'maps']
function getMapQueryKey({ mapId }) {
	return [...MAPS_ROOT_QUERY_KEY, mapId]
}
function getMapInfoQueryKey({ mapId }) {
	return [...getMapQueryKey({ mapId }), 'info']
}
function getStyleJsonUrlQueryKey({ mapId }) {
	return [...getMapQueryKey({ mapId }), 'stylejson_url']
}
/**
 * Invalidate queries for this map and the default map (which internally
 * redirects to custom) so that they will be refetched with the new map data.
 */
async function invalidateMapQueries(queryClient, { mapId }) {
	await Promise.all([
		queryClient.invalidateQueries({
			queryKey: getMapQueryKey({ mapId }),
		}),
		queryClient.invalidateQueries({
			queryKey: getMapQueryKey({ mapId: constants_js_1.DEFAULT_MAP_ID }),
		}),
	])
}
// #endregion
// #region Projects
function getProjectsQueryKey() {
	return [ROOT_QUERY_KEY, 'projects']
}
function getProjectByIdQueryKey({ projectId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId]
}
function getProjectSettingsQueryKey({ projectId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, 'project_settings']
}
function getProjectRoleQueryKey({ projectId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, 'role']
}
function getMembersQueryKey({ projectId, includeLeft }) {
	return includeLeft === undefined
		? [ROOT_QUERY_KEY, 'projects', projectId, 'members']
		: [ROOT_QUERY_KEY, 'projects', projectId, 'members', { includeLeft }]
}
function getMemberByIdQueryKey({ projectId, deviceId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, 'members', deviceId]
}
function getInviteLinksQueryKey({ projectId }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, 'invite-links']
}
function getDocumentCreatedByQueryKey({ projectId, originalVersionId }) {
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
function getMediaServerOriginQueryKey() {
	return [ROOT_QUERY_KEY, 'media_server_origin']
}
// #endregion
// #region Documents
function getDocumentsQueryKey({ projectId, docType }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, docType]
}
function getManyDocumentsQueryKey({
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
function getDocumentByDocIdQueryKey({ projectId, docType, docId, lang }) {
	return [ROOT_QUERY_KEY, 'projects', projectId, docType, docId, { lang }]
}
function getDocumentByVersionIdQueryKey({
	projectId,
	docType,
	versionId,
	lang,
}) {
	return [ROOT_QUERY_KEY, 'projects', projectId, docType, versionId, { lang }]
}
// #endregion
