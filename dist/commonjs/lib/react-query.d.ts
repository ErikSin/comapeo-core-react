import type {
	QueryClient,
	UseMutationResult,
	UseQueryResult,
} from '@tanstack/react-query'
import { DistributedPick } from 'type-fest'

import type { WriteableDocumentType } from './types.js'

export declare function baseQueryOptions(): {
	networkMode: 'always'
	retry: false
}
export declare function baseMutationOptions(): {
	networkMode: 'always'
	retry: false
}
declare const PICKED_MUTATION_RESULT_KEYS: readonly [
	'error',
	'mutate',
	'mutateAsync',
	'reset',
	'status',
]
export type FilteredMutationResult<
	TResult extends UseMutationResult<any, any, any, any>,
> = DistributedPick<TResult, (typeof PICKED_MUTATION_RESULT_KEYS)[number]>
/**
 * Filters a `UseMutationResult` to only include a subset of its keys, and uses
 * `DistributedPick` to preserve the discriminated union types of the mutation
 * result based on the `status` property.
 */
export declare function filterMutationResult<
	TResult extends UseMutationResult<any, any, any, any>,
>(
	mutationResult: TResult,
): DistributedPick<
	TResult,
	'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
>
declare const PICKED_QUERY_RESULT_KEYS: readonly [
	'data',
	'error',
	'isRefetching',
	'status',
]
export type FilteredQueryResult<TResult extends UseQueryResult<any, any>> =
	DistributedPick<TResult, (typeof PICKED_QUERY_RESULT_KEYS)[number]>
export declare function filterQueryResult<
	TResult extends UseQueryResult<any, any>,
>(
	queryResult: TResult,
): DistributedPick<TResult, 'data' | 'error' | 'status' | 'isRefetching'>
export declare function getDeviceInfoQueryKey(): readonly [
	'@comapeo/core-react',
	'client',
	'device_info',
]
export declare function getIsArchiveDeviceQueryKey(): readonly [
	'@comapeo/core-react',
	'client',
	'is_archive_device',
]
export declare function getInvitesQueryKey(): readonly [
	'@comapeo/core-react',
	'invites',
]
export declare function getInvitesByIdQueryKey({
	inviteId,
}: {
	inviteId: string
}): readonly [
	'@comapeo/core-react',
	'invites',
	{
		readonly inviteId: string
	},
]
export declare function getJoinRequestsQueryKey(): readonly [
	'@comapeo/core-react',
	'join-requests',
]
export declare function getJoinRequestsByIdQueryKey({
	inviteId,
}: {
	inviteId: string
}): readonly [
	'@comapeo/core-react',
	'join-requests',
	{
		readonly inviteId: string
	},
]
export declare function getMapQueryKey({
	mapId,
}: {
	mapId: string
}): readonly ['@comapeo/core-react', 'maps', string]
export declare function getMapInfoQueryKey({
	mapId,
}: {
	mapId: string
}): readonly ['@comapeo/core-react', 'maps', string, 'info']
export declare function getStyleJsonUrlQueryKey({
	mapId,
}: {
	mapId: string
}): readonly ['@comapeo/core-react', 'maps', string, 'stylejson_url']
/**
 * Invalidate queries for this map and the default map (which internally
 * redirects to custom) so that they will be refetched with the new map data.
 */
export declare function invalidateMapQueries(
	queryClient: QueryClient,
	{
		mapId,
	}: {
		mapId: string
	},
): Promise<void>
export declare function getProjectsQueryKey(): readonly [
	'@comapeo/core-react',
	'projects',
]
export declare function getProjectByIdQueryKey({
	projectId,
}: {
	projectId: string
}): readonly ['@comapeo/core-react', 'projects', string]
export declare function getProjectSettingsQueryKey({
	projectId,
}: {
	projectId: string
}): readonly ['@comapeo/core-react', 'projects', string, 'project_settings']
export declare function getProjectRoleQueryKey({
	projectId,
}: {
	projectId: string
}): readonly ['@comapeo/core-react', 'projects', string, 'role']
export declare function getMembersQueryKey({
	projectId,
	includeLeft,
}: {
	projectId: string
	includeLeft?: boolean
}):
	| readonly ['@comapeo/core-react', 'projects', string, 'members']
	| readonly [
			'@comapeo/core-react',
			'projects',
			string,
			'members',
			{
				readonly includeLeft: boolean
			},
	  ]
export declare function getMemberByIdQueryKey({
	projectId,
	deviceId,
}: {
	projectId: string
	deviceId: string
}): readonly ['@comapeo/core-react', 'projects', string, 'members', string]
export declare function getInviteLinksQueryKey({
	projectId,
}: {
	projectId: string
}): readonly ['@comapeo/core-react', 'projects', string, 'invite-links']
export declare function getDocumentCreatedByQueryKey({
	projectId,
	originalVersionId,
}: {
	projectId: string
	originalVersionId: string
}): readonly [
	'@comapeo/core-react',
	'projects',
	string,
	'document_created_by',
	string,
]
/**
 * We call this within a project hook, because that's the only place the API is
 * exposed right now, but it is the same for all projects, so no need for
 * scoping the query key to the project
 */
export declare function getMediaServerOriginQueryKey(): readonly [
	'@comapeo/core-react',
	'media_server_origin',
]
export declare function getDocumentsQueryKey<D extends WriteableDocumentType>({
	projectId,
	docType,
}: {
	projectId: string
	docType: D
}): readonly ['@comapeo/core-react', 'projects', string, D]
export declare function getManyDocumentsQueryKey<
	D extends WriteableDocumentType,
>({
	projectId,
	docType,
	includeDeleted,
	lang,
}: {
	projectId: string
	docType: D
	includeDeleted?: boolean
	lang?: string
}): readonly [
	'@comapeo/core-react',
	'projects',
	string,
	D,
	{
		readonly includeDeleted: boolean | undefined
		readonly lang: string | undefined
	},
]
export declare function getDocumentByDocIdQueryKey<
	D extends WriteableDocumentType,
>({
	projectId,
	docType,
	docId,
	lang,
}: {
	projectId: string
	docType: D
	docId: string
	lang?: string
}): readonly [
	'@comapeo/core-react',
	'projects',
	string,
	D,
	string,
	{
		readonly lang: string | undefined
	},
]
export declare function getDocumentByVersionIdQueryKey<
	D extends WriteableDocumentType,
>({
	projectId,
	docType,
	versionId,
	lang,
}: {
	projectId: string
	docType: D
	versionId: string
	lang?: string
}): readonly [
	'@comapeo/core-react',
	'projects',
	string,
	D,
	string,
	{
		readonly lang: string | undefined
	},
]
export {}
