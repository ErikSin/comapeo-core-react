import {
	useMutation,
	useQueryClient,
	useSuspenseQuery,
} from '@tanstack/react-query'
import { useMemo } from 'react'

import { getPresetsSelection } from '../lib/presets.js'
import {
	baseMutationOptions,
	baseQueryOptions,
	filterMutationResult,
	getDocumentByDocIdQueryKey,
	getDocumentByVersionIdQueryKey,
	getDocumentsQueryKey,
	getManyDocumentsQueryKey,
} from '../lib/react-query.js'
import { useProjectSettings, useSingleProject } from './projects.js'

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
export function useSingleDocByDocId({ projectId, docType, docId, lang }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = useSuspenseQuery({
		...baseQueryOptions(),
		queryKey: getDocumentByDocIdQueryKey({
			projectId,
			docType,
			docId,
			lang,
		}),
		queryFn: async () => {
			return projectApi[docType].getByDocId(docId, {
				lang,
				// We want to make sure that this throws in the case that no match is found
				mustBeFound: true,
			})
		},
	})
	return {
		// @ts-expect-error Not smart enough
		data,
		error,
		isRefetching,
	}
}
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
export function useSingleDocByVersionId({
	projectId,
	docType,
	versionId,
	lang,
}) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = useSuspenseQuery({
		...baseQueryOptions(),
		queryKey: getDocumentByVersionIdQueryKey({
			projectId,
			docType,
			versionId,
			lang,
		}),
		queryFn: async () => {
			return projectApi[docType].getByVersionId(versionId, { lang })
		},
	})
	return {
		// @ts-expect-error Not smart enough
		data,
		error,
		isRefetching,
	}
}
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
export function useManyDocs({ projectId, docType, includeDeleted, lang }) {
	const { data: projectApi } = useSingleProject({ projectId })
	const { data, error, isRefetching } = useSuspenseQuery({
		...baseQueryOptions(),
		queryKey: getManyDocumentsQueryKey({
			projectId,
			docType,
			includeDeleted,
			lang,
		}),
		queryFn: async () => {
			return projectApi[docType].getMany({
				includeDeleted,
				lang,
			})
		},
	})
	return {
		// @ts-expect-error Not smart enough
		data,
		error,
		isRefetching,
	}
}
/**
 * Create a document for a project.
 *
 * @param opts.docType Document type to create.
 * @param opts.projectId Public ID of project to create document for.
 */
export function useCreateDocument({ docType, projectId }) {
	const queryClient = useQueryClient()
	const { data: projectApi } = useSingleProject({ projectId })
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ value }) => {
				return (
					projectApi[docType]
						// @ts-expect-error TS not handling this well
						.create({ ...value, schemaName: docType })
				)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getDocumentsQueryKey({
						projectId,
						docType,
					}),
				})
			},
		}),
	)
}
/**
 * Update a document within a project.
 *
 * @param opts.docType Document type to update.
 * @param opts.projectId Public ID of project document belongs to.
 */
export function useUpdateDocument({
	// TODO: Make this a mutation parameter instead of a hook parameter
	docType,
	projectId,
}) {
	const queryClient = useQueryClient()
	const { data: projectApi } = useSingleProject({ projectId })
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ versionId, value }) => {
				return (
					projectApi[docType]
						// @ts-expect-error TS not handling this well
						.update(versionId, value)
				)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getDocumentsQueryKey({
						projectId,
						docType,
					}),
				})
			},
		}),
	)
}
/**
 * Delete a document within a project.
 *
 * @param opts.docType Document type to delete.
 * @param opts.projectId Public ID of project document belongs to.
 */
export function useDeleteDocument({
	// TODO: Make this a mutation parameter instead of a hook parameter
	docType,
	projectId,
}) {
	const queryClient = useQueryClient()
	const { data: projectApi } = useSingleProject({ projectId })
	// @ts-expect-error Not sure why TS complains here
	return filterMutationResult(
		useMutation({
			...baseMutationOptions(),
			mutationFn: async ({ docId }) => {
				return projectApi[docType].delete(docId)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getDocumentsQueryKey({
						projectId,
						docType,
					}),
				})
			},
		}),
	)
}
const dataTypeToGeometry = {
	observation: 'point',
	track: 'line',
}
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
export function usePresetsSelection({ projectId, dataType, lang }) {
	const { data: projectSettings } = useProjectSettings({ projectId })
	const { data: presets } = useManyDocs({
		projectId,
		docType: 'preset',
		lang,
	})
	const presetsSelection = useMemo(() => {
		const geometry = dataTypeToGeometry[dataType]
		const defaults = projectSettings.defaultPresets?.[geometry]
		return getPresetsSelection(presets, defaults)
	}, [presets, projectSettings.defaultPresets, dataType])
	return presetsSelection
}
