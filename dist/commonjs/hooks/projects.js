'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.useProjectSettings = useProjectSettings
exports.useSingleProject = useSingleProject
exports.useManyProjects = useManyProjects
exports.useSingleMember = useSingleMember
exports.useManyMembers = useManyMembers
exports.useIconUrl = useIconUrl
exports.useAttachmentUrl = useAttachmentUrl
exports.useDocumentCreatedBy = useDocumentCreatedBy
exports.useOwnRoleInProject = useOwnRoleInProject
exports.useAddServerPeer = useAddServerPeer
exports.useRemoveServerPeer = useRemoveServerPeer
exports.useCreateProject = useCreateProject
exports.useLeaveProject = useLeaveProject
exports.useImportProjectCategories = useImportProjectCategories
exports.useImportProjectConfig = useImportProjectConfig
exports.useUpdateProjectSettings = useUpdateProjectSettings
exports.useChangeMemberRole = useChangeMemberRole
exports.useRemoveMember = useRemoveMember
exports.useProjectOwnRoleChangeListener = useProjectOwnRoleChangeListener
exports.useCreateBlob = useCreateBlob
exports.useSyncState = useSyncState
exports.useDataSyncProgress = useDataSyncProgress
exports.useStartSync = useStartSync
exports.useStopSync = useStopSync
exports.useConnectSyncServers = useConnectSyncServers
exports.useDisconnectSyncServers = useDisconnectSyncServers
exports.useSetAutostopDataSyncTimeout = useSetAutostopDataSyncTimeout
exports.useExportGeoJSON = useExportGeoJSON
exports.useExportZipFile = useExportZipFile
exports.useManyInviteLinks = useManyInviteLinks
exports.useCreateInviteLink = useCreateInviteLink
exports.useCancelInviteLink = useCancelInviteLink
exports.useAcceptInviteLinkRequest = useAcceptInviteLinkRequest
exports.useDenyInviteLinkRequest = useDenyInviteLinkRequest
const react_query_1 = require('@tanstack/react-query')
const react_1 = require('react')
const react_query_js_1 = require('../lib/react-query.js')
const sync_js_1 = require('../lib/sync.js')
const urls_js_1 = require('../lib/urls.js')
const client_js_1 = require('./client.js')
function getProjectByIdQueryOptions({ clientApi, projectId }) {
	return (0, react_query_1.queryOptions)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getProjectByIdQueryKey)({ projectId }),
		queryFn: async () => {
			return clientApi.getProject(projectId)
		},
		// Keep project instances around indefinitely - shouldn't be a memory
		// problem because these are only lightweight proxy objects, and project
		// references are kept indefinitely on the backend anyway once they are
		// accessed
		staleTime: Infinity,
		gcTime: Infinity,
	})
}
/**
 * Retrieve the project settings for a project.
 *
 * @param opts.projectId Project public ID
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { data } = useProjectSettings({ projectId: '...' })
 *
 *   console.log(data.name)
 * }
 * ```
 */
function useProjectSettings({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getProjectSettingsQueryKey)({ projectId }),
		queryFn: async () => {
			return projectApi.$getProjectSettings()
		},
	})
	return { data, error, isRefetching }
}
/**
 * Retrieve a project API instance for a project.
 *
 * This is mostly used internally by the other hooks and should only be used if certain project APIs are not exposed via the hooks.
 *
 * @param opts.projectId Project public ID
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { data } = useSingleProject({ projectId: '...' })
 * }
 * ```
 */
function useSingleProject({ projectId }) {
	const clientApi = (0, client_js_1.useClientApi)()
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)(
		getProjectByIdQueryOptions({ clientApi, projectId }),
	)
	return { data, error, isRefetching }
}
/**
 * Retrieve project information for each project that exists.
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { data } = useManyProjects()
 *
 *   console.log(data.map(project => project.name))
 * }
 * ```
 */
function useManyProjects() {
	const clientApi = (0, client_js_1.useClientApi)()
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getProjectsQueryKey)(),
		queryFn: async () => {
			return clientApi.listProjects()
		},
	})
	return { data, error, isRefetching }
}
/**
 * Retrieve a single member of a project.
 *
 * @param opts.projectId Project public ID
 * @param opts.projectId Device ID of interest
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { data } = useSingleMember({ projectId: '...', deviceId: '...' })
 *
 *   console.log(data.role)
 * }
 * ```
 */
function useSingleMember({ projectId, deviceId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getMemberByIdQueryKey)({
			projectId,
			deviceId,
		}),
		queryFn: async () => {
			return projectApi.$member.getById(deviceId)
		},
	})
	return { data, error, isRefetching }
}
/**
 * Retrieve all members of a project.
 *
 * @param opts.projectId Project public ID
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const activeMembers1 = useManyMembers({ projectId: '...' })
 *   const activeMembers2 = useManyMembers({ projectId: '...', includeLeft: false })
 *
 *   const allMembers = useManyMembers({ projectId: '...', includeLeft: true })
 * }
 * ```
 */
function useManyMembers({ projectId, includeLeft }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getMembersQueryKey)({
			projectId,
			includeLeft,
		}),
		queryFn: async () => {
			return projectApi.$member.getMany({ includeLeft })
		},
	})
	return { data, error, isRefetching }
}
/**
 * Retrieve a URL that points to icon resources served by the embedded HTTP server.
 *
 * _TODO: Explain bitmap opts vs svg opts_
 *
 * @param opts.projectId Project public ID
 * @param opts.iconId Icon ID of interest
 * @param opts.mimeType MIME type of desired resource
 * @param opts.pixelDensity Pixel density resource (only applicable when `mimeType` is `'image/png'`)
 * @param opts.size Size of desired resource
 *
 * @example
 * ```tsx
 * function PngExample() {
 *   const { data } = useIconUrl({
 *     projectId: '...',
 *     iconId: '...',
 *     mimeType: 'image/png',
 *     pixelDensity: 1,
 *     size: 'medium'
 *   })
 * }
 * ```
 *
 * ```tsx
 * function SvgExample() {
 *   const { data } = useIconUrl({
 *     projectId: '...',
 *     iconId: '...',
 *     mimeType: 'image/svg',
 *     size: 'medium'
 *   })
 * }
 * ```
 */
function useIconUrl({ projectId, iconId, ...mimeBasedOpts }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const {
		data: serverOrigin,
		error,
		isRefetching,
	} = useMediaServerOrigin({ projectApi })
	const iconUrl = (0, urls_js_1.getIconUrl)({
		serverOrigin,
		iconId,
		projectId,
		mimeBasedOpts,
	})
	return { data: iconUrl, error, isRefetching }
}
/**
 * Retrieve a URL that points to a desired blob resource.
 *
 * _TODO: Explain BlobId in more depth_
 *
 * @param opts.projectId Project public Id
 * @param opts.blobId Blob ID of the desired resource
 *
 * @example
 * ```tsx
 * function PhotoExample() {
 *   const { data } = useAttachmentUrl({
 *     projectId: '...',
 *     blobId: {
 *       type: 'photo',
 *       variant: 'thumbnail',
 *       name: '...',
 *       driveId: '...',
 *     }
 *   })
 * }
 * ```
 *
 * ```tsx
 * function AudioExample() {
 *   const { data } = useAttachmentUrl({
 *     projectId: '...',
 *     blobId: {
 *       type: 'audio',
 *       variant: 'original',
 *       name: '...',
 *       driveId: '...',
 *     }
 *   })
 * }
 * ```
 *
 * ```tsx
 * function VideoExample() {
 *   const { data } = useAttachmentUrl({
 *     projectId: '...',
 *     blobId: {
 *       type: 'video',
 *       variant: 'original',
 *       name: '...',
 *       driveId: '...',
 *     }
 *   })
 * }
 * ```
 */
function useAttachmentUrl({ projectId, blobId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const {
		data: serverOrigin,
		error,
		isRefetching,
	} = useMediaServerOrigin({ projectApi })
	const blobUrl = (0, urls_js_1.getBlobUrl)({ serverOrigin, projectId, blobId })
	return { data: blobUrl, error, isRefetching }
}
// Used as a placeholder so that we can read the server port from the $blobs.getUrl() method
const FAKE_BLOB_ID = {
	type: 'photo',
	variant: 'original',
	name: 'name',
	driveId: 'drive-id',
}
/**
 * @internal
 * Hack to retrieve the media server origin (protocol + host).
 */
function useMediaServerOrigin({ projectApi }) {
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		// HACK: The server doesn't yet expose a method to get its origin, so we use
		// the existing $blobs.getUrl() to get the origin with a fake BlobId. The origin
		// is the same regardless of the blobId, so it's not necessary to include it
		// as a dep for the query key.
		queryKey: (0, react_query_js_1.getMediaServerOriginQueryKey)(),
		queryFn: async () => {
			const url = await projectApi.$blobs.getUrl(FAKE_BLOB_ID)
			return new URL(url).origin
		},
		staleTime: 'static',
		gcTime: Infinity,
	})
	return { data, error, isRefetching }
}
// TODO: Eventually remove in favor of this information being provided by the backend when retrieving documents
/**
 * Retrieve the device ID that created a document.
 *
 * @param opts.projectId Project public ID
 * @param opts.originalVersionId Version ID of document
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { data } = useDocumentCreatedBy({
 *     projectId: '...',
 *     originalVersionId: '...',
 *   })
 * }
 * ```
 *
 * @deprecated Use `createdBy` field from document read hooks.
 */
function useDocumentCreatedBy({ projectId, originalVersionId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getDocumentCreatedByQueryKey)({
			projectId,
			originalVersionId,
		}),
		queryFn: async () => {
			return projectApi.$originalVersionIdToDeviceId(originalVersionId)
		},
		staleTime: 'static',
		gcTime: Infinity,
	})
	return { data, error, isRefetching }
}
/**
 * Get the role for the current device in a specified project.
 * This is a more convenient alternative to using the `useOwnDeviceInfo` and `useManyMembers` hooks.
 *
 * @param opts.projectId Project public ID
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { data } = useOwnRoleInProject({
 *     projectId: '...',
 *   })
 * }
 * ```
 */
function useOwnRoleInProject({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getProjectRoleQueryKey)({ projectId }),
		queryFn: async () => {
			return projectApi.$getOwnRole()
		},
	})
	return { data, error, isRefetching }
}
function useAddServerPeer({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ baseUrl, dangerouslyAllowInsecureConnections }) => {
				return projectApi.$member.addServerPeer(baseUrl, {
					dangerouslyAllowInsecureConnections,
				})
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getMembersQueryKey)({ projectId }),
				})
			},
		}),
	)
}
function useRemoveServerPeer({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({
				serverDeviceId,
				dangerouslyAllowInsecureConnections,
			}) => {
				return projectApi.$member.removeServerPeer(serverDeviceId, {
					dangerouslyAllowInsecureConnections,
				})
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getMembersQueryKey)({ projectId }),
				})
			},
		}),
	)
}
/**
 * Create a new project.
 */
function useCreateProject() {
	const queryClient = (0, react_query_1.useQueryClient)()
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (opts) => {
				// Have to avoid passing `undefined` explicitly
				// See https://github.com/digidem/rpc-reflector/issues/21
				return opts ? clientApi.createProject(opts) : clientApi.createProject()
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getProjectsQueryKey)(),
				})
			},
		}),
	)
}
/**
 * Leave an existing project.
 */
function useLeaveProject() {
	const queryClient = (0, react_query_1.useQueryClient)()
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ projectId }) => {
				return clientApi.leaveProject(projectId)
			},
			onSuccess: (_data, { projectId }) => {
				const queryKey = (0, react_query_js_1.getProjectByIdQueryKey)({
					projectId,
				})
				// Leaving closes the project's non-auth data stores, so refetching its
				// queries would error. Mark them stale without refetching.
				queryClient.invalidateQueries({
					queryKey,
					refetchType: 'none',
				})
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getProjectsQueryKey)(),
					// The inverse of above - refetch all projects queries except the one for the left project
					predicate: (query) =>
						!(0, react_query_1.matchQuery)({ queryKey }, query),
				})
			},
		}),
	)
}
/**
 * Update the categories of a project using an external file.
 *
 * @param opts.projectId Public ID of the project to apply changes to.
 */
function useImportProjectCategories({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: ({ filePath }) => {
				return projectApi.$importCategories({ filePath })
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getProjectByIdQueryKey)({ projectId }),
				})
			},
		}),
	)
}
/**
 * Update the configuration of a project using an external file.
 *
 * @deprecated Use `useImportProjectCategories` instead.
 * @param opts.projectId Public ID of the project to apply changes to.
 */
function useImportProjectConfig({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: ({ configPath }) => {
				return projectApi.importConfig({ configPath })
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getProjectByIdQueryKey)({ projectId }),
				})
			},
		}),
	)
}
/**
 * Update the settings of a project.
 *
 * @param opts.projectId Public ID of the project to apply changes to.
 */
function useUpdateProjectSettings({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (value) => {
				return projectApi.$setProjectSettings(value)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getProjectsQueryKey)(),
				})
			},
		}),
	)
}
/**
 * Change a project member's role.
 *
 * @param opts.projectId Project public ID
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { mutate } = useChangeMemberRole({ projectId: '...' })
 *   // Use one of: COORDINATOR_ROLE_ID, MEMBER_ROLE_ID, BLOCKED_ROLE_ID
 *   mutate({ deviceId: '...', roleId: COORDINATOR_ROLE_ID })
 * }
 * ```
 */
function useChangeMemberRole({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ deviceId, roleId }) => {
				return projectApi.$member.assignRole(deviceId, roleId)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getMembersQueryKey)({ projectId }),
				})
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getProjectRoleQueryKey)({ projectId }),
				})
			},
		}),
	)
}
/**
 * Remove a member from a project, providing an optional reason for removal.
 *
 * Do NOT use this for removing your own device from a project. Use `useLeaveProject` instead.
 *
 * @param opts.projectId Project public ID
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { mutate } = useRemoveMember({ projectId: '...' })
 *   mutate({
 *     deviceId: '...',
 *     // Optional
 *     reason: '...',
 *   })
 * }
 * ```
 */
function useRemoveMember({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ deviceId, reason }) => {
				// Have to avoid passing `undefined` explicitly
				// See https://github.com/digidem/rpc-reflector/issues/21
				return reason
					? projectApi.$member.remove(deviceId, { reason })
					: projectApi.$member.remove(deviceId)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getMembersQueryKey)({ projectId }),
				})
			},
		}),
	)
}
/**
 * Set up listener for changes to your own role in a project.
 * It is necessary to use this if you want the project role-related read hooks to update
 * based on role change events that are received in the background.
 *
 *
 *
 * @example
 * ```tsx
 * function ListenerComponent({ projectId }: { projectId: string }) {
 *   // Set up the listener
 *   useProjectOwnRoleChangeListener({ projectId })
 * }
 *
 * // Handle role change events separately
 * function EventHandlerComponent() {
 *   const { data: projectApi } = useSingleProject({ projectId })
 *
 *   useEffect(() => {
 *     function handleRoleChangeEvent(event) {
 * 	     // Do something with event...
 *     }
 *
 *     projectApi.addListener('own-role-change', handleRoleChangeEvent)
 *
 *     return () => {
 *       projectApi.removeListener('own-role-change', handleRoleChangeEvent)
 *     }
 *   }, [projectApi])
 * }
 * ```
 */
function useProjectOwnRoleChangeListener({ projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = useSingleProject({ projectId })
	;(0, react_1.useEffect)(() => {
		function invalidateCache() {
			queryClient.invalidateQueries({
				queryKey: (0, react_query_js_1.getMembersQueryKey)({ projectId }),
			})
			queryClient.invalidateQueries({
				queryKey: (0, react_query_js_1.getProjectRoleQueryKey)({ projectId }),
			})
		}
		projectApi.addListener('own-role-change', invalidateCache)
		return () => {
			projectApi.removeListener('own-role-change', invalidateCache)
		}
	}, [projectApi, queryClient, projectId])
}
/**
 * Create a blob for a project.
 *
 * @param opts.projectId Public project ID of project to apply to changes to.
 */
function useCreateBlob({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ original, preview, thumbnail, metadata }) => {
				return projectApi.$blobs.create(
					{ original, preview, thumbnail },
					metadata,
				)
			},
		}),
	)
}
const PROJECT_SYNC_STORE_MAP = new WeakMap()
function useSyncStore({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	let syncStore = PROJECT_SYNC_STORE_MAP.get(projectApi)
	if (!syncStore) {
		syncStore = new sync_js_1.SyncStore(projectApi)
		PROJECT_SYNC_STORE_MAP.set(projectApi, syncStore)
	}
	return syncStore
}
/**
 * Hook to subscribe to the current sync state.
 *
 * Creates a global singleton for each project, to minimize traffic over IPC -
 * this hook can safely be used in more than one place without attaching
 * additional listeners across the IPC channel.
 *
 * @example
 * ```ts
 * function Example() {
 *     const syncState = useSyncState({ projectId });
 *
 *     if (!syncState) {
 *         // Sync information hasn't been loaded yet
 *     }
 *
 *     // Actual info about sync state is available...
 * }
 * ```
 *
 * @param opts.projectId Project public ID
 */
function useSyncState({ projectId }) {
	const syncStore = useSyncStore({ projectId })
	const { subscribe, getStateSnapshot } = syncStore
	return (0, react_1.useSyncExternalStore)(subscribe, getStateSnapshot)
}
/**
 * Provides the progress of data sync for sync-enabled connected peers
 *
 * @returns `null` if no sync state events have been received. Otherwise returns a value between 0 and 1 (inclusive)
 */
function useDataSyncProgress({ projectId }) {
	const { subscribe, getDataProgressSnapshot } = useSyncStore({ projectId })
	return (0, react_1.useSyncExternalStore)(subscribe, getDataProgressSnapshot)
}
function useStartSync({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (opts) => {
				// Have to avoid passing `undefined` explicitly
				// See https://github.com/digidem/rpc-reflector/issues/21
				return opts ? projectApi.$sync.start(opts) : projectApi.$sync.start()
			},
		}),
	)
}
function useStopSync({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async () => {
				return projectApi.$sync.stop()
			},
		}),
	)
}
function useConnectSyncServers({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async () => {
				return projectApi.$sync.connectServers()
			},
		}),
	)
}
function useDisconnectSyncServers({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async () => {
				return projectApi.$sync.disconnectServers()
			},
		}),
	)
}
function useSetAutostopDataSyncTimeout({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ after }) => {
				return projectApi.$sync.setAutostopDataSyncTimeout(after)
			},
		}),
	)
}
/**
 * Creates a GeoJson file with all the observations and/or tracks in the project.
 *
 * @param opts.projectId Public ID of the project to apply changes to.
 */
function useExportGeoJSON({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (opts) => {
				return projectApi.exportGeoJSONFile(opts.path, opts.exportOptions)
			},
		}),
	)
}
/**
 * Creates a zip file containing a GeoJson file with all the observations and/or tracks in the project and all associated attachments (photos and audio).
 *
 * @param opts.projectId Public ID of the project to apply changes to.
 */
function useExportZipFile({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async (opts) => {
				return projectApi.exportZipFile(opts.path, opts.exportOptions)
			},
		}),
	)
}
/**
 * Get all active invite links.
 */
function useManyInviteLinks({ projectId }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getInviteLinksQueryKey)({ projectId }),
		queryFn: async () => {
			return projectApi.$member.listInviteLinks()
		},
	})
	return { data, error, isRefetching }
}
/**
 * Create an invite link for a project.
 */
function useCreateInviteLink() {
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ projectId, ...inviteOptions }, context) => {
				const projectApi = await context.client.query({
					...getProjectByIdQueryOptions({ clientApi, projectId }),
					staleTime: 'static',
				})
				return projectApi.$member.createInviteLink(inviteOptions)
			},
			onSuccess: async (_data, variables, _onMutateResult, context) => {
				context.client.invalidateQueries({
					queryKey: (0, react_query_js_1.getInviteLinksQueryKey)({
						projectId: variables.projectId,
					}),
				})
			},
		}),
	)
}
/**
 * Cancel a created invite link or all invite links for a project. If `inviteId` is not specified,
 * all invite links are cancelled.
 *
 * @example
 * ts```
 * function Example() {
 *   const cancelInviteLink = useCancelInviteLink()
 *
 *   // Cancel a specific invite link
 *   cancelInviteLink.mutate({ projectId: '...', inviteId: '...' })
 *
 *   // Cancel all invite links
 *   cancelInviteLink.mutate({ projectId: '...' })
 * }
 * ```
 */
function useCancelInviteLink() {
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ projectId, inviteId }, context) => {
				const projectApi = await context.client.query({
					...getProjectByIdQueryOptions({ clientApi, projectId }),
					staleTime: 'static',
				})
				// Have to avoid passing `undefined` explicitly
				// See https://github.com/digidem/rpc-reflector/issues/21
				return inviteId
					? projectApi.$member.cancelInviteLink(inviteId)
					: projectApi.$member.cancelInviteLink()
			},
			onSuccess: async (_data, variables, _onMutateResult, context) => {
				context.client.invalidateQueries({
					queryKey: (0, react_query_js_1.getInviteLinksQueryKey)({
						projectId: variables.projectId,
					}),
				})
			},
		}),
	)
}
/**
 * Accept an invite link join request for a project.
 */
function useAcceptInviteLinkRequest() {
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ projectId, inviteId, deviceId }, context) => {
				const projectApi = await context.client.query({
					...getProjectByIdQueryOptions({ clientApi, projectId }),
					staleTime: 'static',
				})
				return projectApi.$member.acceptInviteLinkRequest(inviteId, deviceId)
			},
			onSuccess: async (_data, variables, _onMutateResult, context) => {
				context.client.invalidateQueries({
					queryKey: (0, react_query_js_1.getInviteLinksQueryKey)({
						projectId: variables.projectId,
					}),
				})
				context.client.invalidateQueries({
					queryKey: (0, react_query_js_1.getMembersQueryKey)({
						projectId: variables.projectId,
					}),
				})
			},
		}),
	)
}
/**
 * Deny an invite link join request for a project.
 */
function useDenyInviteLinkRequest() {
	const clientApi = (0, client_js_1.useClientApi)()
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ projectId, inviteId, deviceId }, context) => {
				const projectApi = await context.client.query({
					...getProjectByIdQueryOptions({ clientApi, projectId }),
					staleTime: 'static',
				})
				return projectApi.$member.denyInviteLinkRequest(inviteId, deviceId)
			},
			onSuccess: async (_data, variables, _onMutateResult, context) => {
				context.client.invalidateQueries({
					queryKey: (0, react_query_js_1.getInviteLinksQueryKey)({
						projectId: variables.projectId,
					}),
				})
			},
		}),
	)
}
