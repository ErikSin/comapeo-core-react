import type { ComapeoProjectClientApi } from '@comapeo/ipc'
import {
	type UseMutationResult,
	type UseSuspenseQueryResult,
} from '@tanstack/react-query'

import { type FilteredMutationResult } from '../lib/react-query.js'
import type { WriteableDocumentType, WriteableValue } from '../lib/types.js'

/**
 * Retrieve a single document from the database based on the document's document ID.
 *
 * Triggers the closest error boundary if the document cannot be found
 *
 * @param opts.projectId Project public ID
 * @param opts.docType Document type of interest
 * @param opts.docId Document ID
 * @param opts.lang Language to translate the document into
 *
 * @example
 * ```tsx
 * function SingleDocumentByDocIdExample() {
 *   const { data } = useSingleDocByDocId({
 *     projectId: '...',
 *     docType: 'observation',
 *     docId: '...',
 *   })
 *
 *   console.log(data.schemaName) // logs 'observation'
 * }
 * ```
 */
export declare function useSingleDocByDocId<D extends WriteableDocumentType>({
	projectId,
	docType,
	docId,
	lang,
}: {
	projectId: string
	docType: D
	docId: string
	lang?: string
}): Pick<
	UseSuspenseQueryResult<
		NonNullable<Awaited<ReturnType<ComapeoProjectClientApi[D]['getByDocId']>>>
	>,
	'data' | 'error' | 'isRefetching'
>
/**
 * Retrieve a single document from the database based on the document's version ID.
 *
 * Triggers the closest error boundary if the document cannot be found.
 *
 * @param opts.projectId Project public ID
 * @param opts.docType Document type of interest
 * @param opts.versionId Document's version ID
 * @param opts.lang Language to translate the document into
 *
 *  * @example
 * ```tsx
 * function SingleDocumentByVersionIdExample() {
 *   const { data } = useSingleDocByVersionId({
 *     projectId: '...',
 *     docType: 'observation',
 *     docId: '...',
 *   })
 *
 *   console.log(data.schemaName) // logs 'observation'
 * }
 * ```
 */
export declare function useSingleDocByVersionId<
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
}): Pick<
	UseSuspenseQueryResult<
		Awaited<ReturnType<ComapeoProjectClientApi[D]['getByVersionId']>>
	>,
	'data' | 'error' | 'isRefetching'
>
/**
 * Retrieve all documents of a specific `docType`.
 *
 * @param opts.projectId Project public ID
 * @param opts.docType Document type of interest
 * @param opts.includeDeleted Include documents that have been marked as deleted
 * @param opts.lang Language to translate the documents into
 *
 * @example
 * ```tsx
 * function BasicExample() {
 *   const { data } = useManyDocs({
 *     projectId: '...',
 *     docType: 'observations',
 *   })
 * }
 * ```
 *
 * ```tsx
 * function useAllObservations(opts) {
 *   return useManyDocs({
 *     ...opts,
 *     docType: 'observations',
 *   })
 * }
 *
 * function useAllPresets(opts) {
 *   return useManyDocs({
 *     ...opts,
 *     docType: 'presets',
 *   })
 * }
 * ```
 */
export declare function useManyDocs<D extends WriteableDocumentType>({
	projectId,
	docType,
	includeDeleted,
	lang,
}: {
	projectId: string
	docType: D
	includeDeleted?: boolean
	lang?: string
}): Pick<
	UseSuspenseQueryResult<
		Awaited<ReturnType<ComapeoProjectClientApi[D]['getMany']>>
	>,
	'data' | 'error' | 'isRefetching'
>
/**
 * Create a document for a project.
 *
 * @param opts.docType Document type to create.
 * @param opts.projectId Public ID of project to create document for.
 */
export declare function useCreateDocument<D extends WriteableDocumentType>({
	docType,
	projectId,
}: {
	docType: D
	projectId: string
}): FilteredMutationResult<
	UseMutationResult<
		Awaited<ReturnType<ComapeoProjectClientApi[D]['create']>>,
		Error,
		{
			value: Omit<WriteableValue<D>, 'schemaName'>
		}
	>
>
/**
 * Update a document within a project.
 *
 * @param opts.docType Document type to update.
 * @param opts.projectId Public ID of project document belongs to.
 */
export declare function useUpdateDocument<D extends WriteableDocumentType>({
	docType,
	projectId,
}: {
	docType: D
	projectId: string
}): FilteredMutationResult<
	UseMutationResult<
		Awaited<ReturnType<ComapeoProjectClientApi[D]['update']>>,
		Error,
		{
			value: Omit<WriteableValue<D>, 'schemaName'>
			versionId: string
		}
	>
>
/**
 * Delete a document within a project.
 *
 * @param opts.docType Document type to delete.
 * @param opts.projectId Public ID of project document belongs to.
 */
export declare function useDeleteDocument<D extends WriteableDocumentType>({
	docType,
	projectId,
}: {
	docType: D
	projectId: string
}): FilteredMutationResult<
	UseMutationResult<
		Awaited<ReturnType<ComapeoProjectClientApi[D]['delete']>>,
		Error,
		{
			docId: string
		}
	>
>
/**
 * Retrieve presets for category selection, ordered by project settings.
 *
 * Returns presets in the order defined by `projectSettings.defaultPresets` for the
 * specified data type. Falls back to alphabetical order (by preset name) if no defaults are configured.
 *
 * @param opts.projectId Project public ID
 * @param opts.dataType Type of data being created ('observation' or 'track')
 * @param opts.lang Language to translate presets into
 *
 * @example
 * ```tsx
 * function ObservationCategoryChooser() {
 *   const presets = usePresetsSelection({
 *     projectId: '...',
 *     dataType: 'observation',
 *   })
 * }
 * ```
 *
 * ```tsx
 * function TrackCategoryChooser() {
 *   const presets = usePresetsSelection({
 *     projectId: '...',
 *     dataType: 'track',
 *   })
 * }
 * ```
 */
export declare function usePresetsSelection({
	projectId,
	dataType,
	lang,
}: {
	projectId: string
	dataType: 'observation' | 'track'
	lang?: string
}): {
	schemaName: 'preset'
	name: string
	geometry: ('point' | 'vertex' | 'line' | 'area' | 'relation')[]
	tags: import('@comapeo/schema/dist/schema/preset.js', {
		with: { 'resolution-mode': 'import' },
	}).Tags
	addTags: import('@comapeo/schema/dist/schema/preset.js', {
		with: { 'resolution-mode': 'import' },
	}).Tags1
	removeTags: import('@comapeo/schema/dist/schema/preset.js', {
		with: { 'resolution-mode': 'import' },
	}).Tags2
	fieldRefs: {
		docId: string
		versionId: string
	}[]
	iconRef?:
		| {
				docId: string
				versionId: string
		  }
		| undefined
	terms: string[]
	color?: string | undefined
	docId: string
	versionId: string
	originalVersionId: string
	createdAt: string
	updatedAt: string
	links: string[]
	deleted: boolean
}[]
