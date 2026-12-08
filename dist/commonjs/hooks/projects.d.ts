import type {
	BlobApi,
	EditableProjectSettings,
	IconApi,
	MemberApi,
} from '@comapeo/core'
import type {
	ComapeoCoreClientApi,
	ComapeoProjectClientApi,
} from '@comapeo/ipc'
import {
	UseMutationResult,
	type UseSuspenseQueryResult,
} from '@tanstack/react-query'

import { type FilteredMutationResult } from '../lib/react-query.js'
import { type SyncState } from '../lib/sync.js'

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
export declare function useProjectSettings({
	projectId,
}: {
	projectId: string
}): Pick<
	UseSuspenseQueryResult<
		Awaited<ReturnType<ComapeoProjectClientApi['$getProjectSettings']>>
	>,
	'data' | 'error' | 'isRefetching'
>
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
export declare function useSingleProject({
	projectId,
}: {
	projectId: string
}): Pick<
	UseSuspenseQueryResult<ComapeoProjectClientApi>,
	'data' | 'error' | 'isRefetching'
>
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
export declare function useManyProjects(): Pick<
	UseSuspenseQueryResult<
		Awaited<ReturnType<ComapeoCoreClientApi['listProjects']>>
	>,
	'data' | 'error' | 'isRefetching'
>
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
export declare function useSingleMember({
	projectId,
	deviceId,
}: {
	projectId: string
	deviceId: string
}): Pick<
	UseSuspenseQueryResult<
		Awaited<ReturnType<ComapeoProjectClientApi['$member']['getById']>>
	>,
	'data' | 'error' | 'isRefetching'
>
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
export declare function useManyMembers<T extends boolean>({
	projectId,
	includeLeft,
}: {
	projectId: string
	includeLeft?: T
}): Pick<
	UseSuspenseQueryResult<
		T extends true
			? Array<MemberApi.MemberInfo>
			: Array<MemberApi.ActiveMemberInfo>
	>,
	'data' | 'error' | 'isRefetching'
>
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
export declare function useIconUrl({
	projectId,
	iconId,
	...mimeBasedOpts
}: {
	projectId: string
	iconId: string
} & (IconApi.BitmapOpts | IconApi.SvgOpts)): {
	data: string
	error: Error | null
	isRefetching: boolean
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
export declare function useAttachmentUrl({
	projectId,
	blobId,
}: {
	projectId: string
	blobId: BlobApi.BlobId
}): {
	data: string
	error: Error | null
	isRefetching: boolean
}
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
export declare function useDocumentCreatedBy({
	projectId,
	originalVersionId,
}: {
	projectId: string
	originalVersionId: string
}): {
	data: string
	error: Error | null
	isRefetching: boolean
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
export declare function useOwnRoleInProject({
	projectId,
}: {
	projectId: string
}): Pick<
	UseSuspenseQueryResult<
		Awaited<ReturnType<ComapeoProjectClientApi['$getOwnRole']>>
	>,
	'data' | 'error' | 'isRefetching'
>
export declare function useAddServerPeer({ projectId }: { projectId: string }):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					{
						baseUrl: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							baseUrl: string
							dangerouslyAllowInsecureConnections?: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						baseUrl: string
						dangerouslyAllowInsecureConnections?: boolean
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
						baseUrl: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							baseUrl: string
							dangerouslyAllowInsecureConnections?: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						baseUrl: string
						dangerouslyAllowInsecureConnections?: boolean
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
						baseUrl: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							baseUrl: string
							dangerouslyAllowInsecureConnections?: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						baseUrl: string
						dangerouslyAllowInsecureConnections?: boolean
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
						baseUrl: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							baseUrl: string
							dangerouslyAllowInsecureConnections?: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						baseUrl: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
export declare function useRemoveServerPeer({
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
						serverDeviceId: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							serverDeviceId: string
							dangerouslyAllowInsecureConnections?: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						serverDeviceId: string
						dangerouslyAllowInsecureConnections?: boolean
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
						serverDeviceId: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							serverDeviceId: string
							dangerouslyAllowInsecureConnections?: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						serverDeviceId: string
						dangerouslyAllowInsecureConnections?: boolean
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
						serverDeviceId: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							serverDeviceId: string
							dangerouslyAllowInsecureConnections?: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						serverDeviceId: string
						dangerouslyAllowInsecureConnections?: boolean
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
						serverDeviceId: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							serverDeviceId: string
							dangerouslyAllowInsecureConnections?: boolean
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						serverDeviceId: string
						dangerouslyAllowInsecureConnections?: boolean
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Create a new project.
 */
export declare function useCreateProject():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					string,
					Error,
					| {
							name?: string
							configPath?: string
							projectColor?: string
							projectDescription?: string
					  }
					| undefined,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						| {
								name?: string
								configPath?: string
								projectColor?: string
								projectDescription?: string
						  }
						| undefined,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					| {
							name?: string
							configPath?: string
							projectColor?: string
							projectDescription?: string
					  }
					| undefined,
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
					| {
							name?: string
							configPath?: string
							projectColor?: string
							projectDescription?: string
					  }
					| undefined,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						| {
								name?: string
								configPath?: string
								projectColor?: string
								projectDescription?: string
						  }
						| undefined,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					| {
							name?: string
							configPath?: string
							projectColor?: string
							projectDescription?: string
					  }
					| undefined,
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
					| {
							name?: string
							configPath?: string
							projectColor?: string
							projectDescription?: string
					  }
					| undefined,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						| {
								name?: string
								configPath?: string
								projectColor?: string
								projectDescription?: string
						  }
						| undefined,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					| {
							name?: string
							configPath?: string
							projectColor?: string
							projectDescription?: string
					  }
					| undefined,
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
					| {
							name?: string
							configPath?: string
							projectColor?: string
							projectDescription?: string
					  }
					| undefined,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						| {
								name?: string
								configPath?: string
								projectColor?: string
								projectDescription?: string
						  }
						| undefined,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					| {
							name?: string
							configPath?: string
							projectColor?: string
							projectDescription?: string
					  }
					| undefined,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Leave an existing project.
 */
export declare function useLeaveProject():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					{
						projectId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							projectId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						projectId: string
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
						projectId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							projectId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						projectId: string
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
						projectId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							projectId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						projectId: string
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
						projectId: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							projectId: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						projectId: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Update the categories of a project using an external file.
 *
 * @param opts.projectId Public ID of the project to apply changes to.
 */
export declare function useImportProjectCategories({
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
						filePath: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							filePath: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						filePath: string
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
						filePath: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							filePath: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						filePath: string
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
						filePath: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							filePath: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						filePath: string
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
						filePath: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							filePath: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						filePath: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Update the configuration of a project using an external file.
 *
 * @deprecated Use `useImportProjectCategories` instead.
 * @param opts.projectId Public ID of the project to apply changes to.
 */
export declare function useImportProjectConfig({
	projectId,
}: {
	projectId: string
}):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					Error[],
					Error,
					{
						configPath: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Error[],
						Error,
						{
							configPath: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Error[],
					Error,
					{
						configPath: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					Error[],
					Error,
					{
						configPath: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Error[],
						Error,
						{
							configPath: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Error[],
					Error,
					{
						configPath: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					Error[],
					Error,
					{
						configPath: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Error[],
						Error,
						{
							configPath: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Error[],
					Error,
					{
						configPath: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					Error[],
					Error,
					{
						configPath: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						Error[],
						Error,
						{
							configPath: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					Error[],
					Error,
					{
						configPath: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Update the settings of a project.
 *
 * @param opts.projectId Public ID of the project to apply changes to.
 */
export declare function useUpdateProjectSettings({
	projectId,
}: {
	projectId: string
}): FilteredMutationResult<
	UseMutationResult<
		EditableProjectSettings,
		Error,
		Partial<EditableProjectSettings>
	>
>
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
export declare function useChangeMemberRole({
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
						roleId: MemberApi.RoleIdAssignableToOthers
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
							roleId: MemberApi.RoleIdAssignableToOthers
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
						roleId: MemberApi.RoleIdAssignableToOthers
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
						roleId: MemberApi.RoleIdAssignableToOthers
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
							roleId: MemberApi.RoleIdAssignableToOthers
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
						roleId: MemberApi.RoleIdAssignableToOthers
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
						roleId: MemberApi.RoleIdAssignableToOthers
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
							roleId: MemberApi.RoleIdAssignableToOthers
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
						roleId: MemberApi.RoleIdAssignableToOthers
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
						roleId: MemberApi.RoleIdAssignableToOthers
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
							roleId: MemberApi.RoleIdAssignableToOthers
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
						roleId: MemberApi.RoleIdAssignableToOthers
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useRemoveMember({ projectId }: { projectId: string }):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					{
						deviceId: string
						reason?: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
							reason?: string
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
						reason?: string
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
						reason?: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
							reason?: string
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
						reason?: string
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
						reason?: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
							reason?: string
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
						reason?: string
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
						reason?: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							deviceId: string
							reason?: string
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
						reason?: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useProjectOwnRoleChangeListener({
	projectId,
}: {
	projectId: string
}): void
/**
 * Create a blob for a project.
 *
 * @param opts.projectId Public project ID of project to apply to changes to.
 */
export declare function useCreateBlob({ projectId }: { projectId: string }):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					{
						driveId: string
						name: string
						type: 'photo' | 'video' | 'audio'
						hash: string
					},
					Error,
					{
						original: string
						preview?: string
						thumbnail?: string
						metadata: BlobApi.Metadata
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						{
							driveId: string
							name: string
							type: 'photo' | 'video' | 'audio'
							hash: string
						},
						Error,
						{
							original: string
							preview?: string
							thumbnail?: string
							metadata: BlobApi.Metadata
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					{
						driveId: string
						name: string
						type: 'photo' | 'video' | 'audio'
						hash: string
					},
					Error,
					{
						original: string
						preview?: string
						thumbnail?: string
						metadata: BlobApi.Metadata
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverLoadingResult<
					{
						driveId: string
						name: string
						type: 'photo' | 'video' | 'audio'
						hash: string
					},
					Error,
					{
						original: string
						preview?: string
						thumbnail?: string
						metadata: BlobApi.Metadata
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						{
							driveId: string
							name: string
							type: 'photo' | 'video' | 'audio'
							hash: string
						},
						Error,
						{
							original: string
							preview?: string
							thumbnail?: string
							metadata: BlobApi.Metadata
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					{
						driveId: string
						name: string
						type: 'photo' | 'video' | 'audio'
						hash: string
					},
					Error,
					{
						original: string
						preview?: string
						thumbnail?: string
						metadata: BlobApi.Metadata
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverErrorResult<
					{
						driveId: string
						name: string
						type: 'photo' | 'video' | 'audio'
						hash: string
					},
					Error,
					{
						original: string
						preview?: string
						thumbnail?: string
						metadata: BlobApi.Metadata
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						{
							driveId: string
							name: string
							type: 'photo' | 'video' | 'audio'
							hash: string
						},
						Error,
						{
							original: string
							preview?: string
							thumbnail?: string
							metadata: BlobApi.Metadata
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					{
						driveId: string
						name: string
						type: 'photo' | 'video' | 'audio'
						hash: string
					},
					Error,
					{
						original: string
						preview?: string
						thumbnail?: string
						metadata: BlobApi.Metadata
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverSuccessResult<
					{
						driveId: string
						name: string
						type: 'photo' | 'video' | 'audio'
						hash: string
					},
					Error,
					{
						original: string
						preview?: string
						thumbnail?: string
						metadata: BlobApi.Metadata
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						{
							driveId: string
							name: string
							type: 'photo' | 'video' | 'audio'
							hash: string
						},
						Error,
						{
							original: string
							preview?: string
							thumbnail?: string
							metadata: BlobApi.Metadata
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					{
						driveId: string
						name: string
						type: 'photo' | 'video' | 'audio'
						hash: string
					},
					Error,
					{
						original: string
						preview?: string
						thumbnail?: string
						metadata: BlobApi.Metadata
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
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
export declare function useSyncState({
	projectId,
}: {
	projectId: string
}): SyncState | null
/**
 * Provides the progress of data sync for sync-enabled connected peers
 *
 * @returns `null` if no sync state events have been received. Otherwise returns a value between 0 and 1 (inclusive)
 */
export declare function useDataSyncProgress({
	projectId,
}: {
	projectId: string
}): number | null
export declare function useStartSync({ projectId }: { projectId: string }):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					| {
							autostopDataSyncAfter: number | null
					  }
					| undefined,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						| {
								autostopDataSyncAfter: number | null
						  }
						| undefined,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					| {
							autostopDataSyncAfter: number | null
					  }
					| undefined,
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
					| {
							autostopDataSyncAfter: number | null
					  }
					| undefined,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						| {
								autostopDataSyncAfter: number | null
						  }
						| undefined,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					| {
							autostopDataSyncAfter: number | null
					  }
					| undefined,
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
					| {
							autostopDataSyncAfter: number | null
					  }
					| undefined,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						| {
								autostopDataSyncAfter: number | null
						  }
						| undefined,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					| {
							autostopDataSyncAfter: number | null
					  }
					| undefined,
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
					| {
							autostopDataSyncAfter: number | null
					  }
					| undefined,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						| {
								autostopDataSyncAfter: number | null
						  }
						| undefined,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					| {
							autostopDataSyncAfter: number | null
					  }
					| undefined,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
export declare function useStopSync({ projectId }: { projectId: string }):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
export declare function useConnectSyncServers({
	projectId,
}: {
	projectId: string
}):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
export declare function useDisconnectSyncServers({
	projectId,
}: {
	projectId: string
}):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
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
					void,
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						void,
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					void,
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
export declare function useSetAutostopDataSyncTimeout({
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
						after: number | null
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							after: number | null
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						after: number | null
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
						after: number | null
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							after: number | null
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						after: number | null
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
						after: number | null
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							after: number | null
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						after: number | null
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
						after: number | null
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							after: number | null
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						after: number | null
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Creates a GeoJson file with all the observations and/or tracks in the project.
 *
 * @param opts.projectId Public ID of the project to apply changes to.
 */
export declare function useExportGeoJSON({ projectId }: { projectId: string }):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
						}
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							path: string
							exportOptions: {
								observations?: boolean
								tracks?: boolean
								lang?: string
							}
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
						}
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
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
						}
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							path: string
							exportOptions: {
								observations?: boolean
								tracks?: boolean
								lang?: string
							}
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
						}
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
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
						}
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							path: string
							exportOptions: {
								observations?: boolean
								tracks?: boolean
								lang?: string
							}
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
						}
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
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
						}
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							path: string
							exportOptions: {
								observations?: boolean
								tracks?: boolean
								lang?: string
							}
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
						}
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Creates a zip file containing a GeoJson file with all the observations and/or tracks in the project and all associated attachments (photos and audio).
 *
 * @param opts.projectId Public ID of the project to apply changes to.
 */
export declare function useExportZipFile({ projectId }: { projectId: string }):
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
							attachments?: boolean
						}
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							path: string
							exportOptions: {
								observations?: boolean
								tracks?: boolean
								lang?: string
								attachments?: boolean
							}
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
							attachments?: boolean
						}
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
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
							attachments?: boolean
						}
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							path: string
							exportOptions: {
								observations?: boolean
								tracks?: boolean
								lang?: string
								attachments?: boolean
							}
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
							attachments?: boolean
						}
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
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
							attachments?: boolean
						}
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							path: string
							exportOptions: {
								observations?: boolean
								tracks?: boolean
								lang?: string
								attachments?: boolean
							}
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
							attachments?: boolean
						}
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
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
							attachments?: boolean
						}
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						string,
						Error,
						{
							path: string
							exportOptions: {
								observations?: boolean
								tracks?: boolean
								lang?: string
								attachments?: boolean
							}
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					string,
					Error,
					{
						path: string
						exportOptions: {
							observations?: boolean
							tracks?: boolean
							lang?: string
							attachments?: boolean
						}
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Get all active invite links.
 */
export declare function useManyInviteLinks({
	projectId,
}: {
	projectId: string
}): Pick<
	UseSuspenseQueryResult<Array<MemberApi.InviteLink>>,
	'data' | 'error' | 'isRefetching'
>
/**
 * Create an invite link for a project.
 */
export declare function useCreateInviteLink(): FilteredMutationResult<
	UseMutationResult<
		string,
		Error,
		{
			/** Public ID of relevant project. */
			projectId: string
		} & Omit<MemberApi.InviteOptions, '__testOnlyInviteId'>
	>
>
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
export declare function useCancelInviteLink():
	| Pick<
			import('@tanstack/react-query').Override<
				import('@tanstack/react-query').MutationObserverIdleResult<
					void,
					Error,
					{
						/** Public ID of relevant project. */
						projectId: string
						/** ID of relevant invite. */
						inviteId?: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							/** Public ID of relevant project. */
							projectId: string
							/** ID of relevant invite. */
							inviteId?: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						/** Public ID of relevant project. */
						projectId: string
						/** ID of relevant invite. */
						inviteId?: string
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
						/** Public ID of relevant project. */
						projectId: string
						/** ID of relevant invite. */
						inviteId?: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							/** Public ID of relevant project. */
							projectId: string
							/** ID of relevant invite. */
							inviteId?: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						/** Public ID of relevant project. */
						projectId: string
						/** ID of relevant invite. */
						inviteId?: string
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
						/** Public ID of relevant project. */
						projectId: string
						/** ID of relevant invite. */
						inviteId?: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							/** Public ID of relevant project. */
							projectId: string
							/** ID of relevant invite. */
							inviteId?: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						/** Public ID of relevant project. */
						projectId: string
						/** ID of relevant invite. */
						inviteId?: string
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
						/** Public ID of relevant project. */
						projectId: string
						/** ID of relevant invite. */
						inviteId?: string
					},
					unknown
				>,
				{
					mutate: import('@tanstack/react-query').UseMutateFunction<
						void,
						Error,
						{
							/** Public ID of relevant project. */
							projectId: string
							/** ID of relevant invite. */
							inviteId?: string
						},
						unknown
					>
				}
			> & {
				mutateAsync: import('@tanstack/react-query').UseMutateAsyncFunction<
					void,
					Error,
					{
						/** Public ID of relevant project. */
						projectId: string
						/** ID of relevant invite. */
						inviteId?: string
					},
					unknown
				>
			},
			'error' | 'status' | 'mutate' | 'reset' | 'mutateAsync'
	  >
/**
 * Accept an invite link join request for a project.
 */
export declare function useAcceptInviteLinkRequest(): FilteredMutationResult<
	UseMutationResult<
		MemberApi.InviteDecision,
		Error,
		{
			/** Public ID of relevant project.  */
			projectId: string
			/** ID of relevant invite. */
			inviteId: string
			/** ID of device who sent join request. */
			deviceId: string
		}
	>
>
/**
 * Deny an invite link join request for a project.
 */
export declare function useDenyInviteLinkRequest(): FilteredMutationResult<
	UseMutationResult<
		void,
		Error,
		{
			/** Public ID of relevant project.  */
			projectId: string
			/** ID of relevant invite. */
			inviteId: string
			/** ID of device who sent join request. */
			deviceId: string
		}
	>
>
