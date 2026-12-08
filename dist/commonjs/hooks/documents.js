'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.useSingleDocByDocId = useSingleDocByDocId
exports.useSingleDocByVersionId = useSingleDocByVersionId
exports.useManyDocs = useManyDocs
exports.useCreateDocument = useCreateDocument
exports.useUpdateDocument = useUpdateDocument
exports.useDeleteDocument = useDeleteDocument
exports.usePresetsSelection = usePresetsSelection
const react_query_1 = require('@tanstack/react-query')
const react_1 = require('react')
const presets_js_1 = require('../lib/presets.js')
const react_query_js_1 = require('../lib/react-query.js')
const projects_js_1 = require('./projects.js')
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
function useSingleDocByDocId({ projectId, docType, docId, lang }) {
	const { data: projectApi } = (0, projects_js_1.useSingleProject)({
		projectId,
	})
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getDocumentByDocIdQueryKey)({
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
function useSingleDocByVersionId({ projectId, docType, versionId, lang }) {
	const { data: projectApi } = (0, projects_js_1.useSingleProject)({
		projectId,
	})
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getDocumentByVersionIdQueryKey)({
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
function useManyDocs({ projectId, docType, includeDeleted, lang }) {
	const { data: projectApi } = (0, projects_js_1.useSingleProject)({
		projectId,
	})
	const { data, error, isRefetching } = (0, react_query_1.useSuspenseQuery)({
		...(0, react_query_js_1.baseQueryOptions)(),
		queryKey: (0, react_query_js_1.getManyDocumentsQueryKey)({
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
function useCreateDocument({ docType, projectId }) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = (0, projects_js_1.useSingleProject)({
		projectId,
	})
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ value }) => {
				return (
					projectApi[docType]
						// @ts-expect-error TS not handling this well
						.create({ ...value, schemaName: docType })
				)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getDocumentsQueryKey)({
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
function useUpdateDocument({
	// TODO: Make this a mutation parameter instead of a hook parameter
	docType,
	projectId,
}) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = (0, projects_js_1.useSingleProject)({
		projectId,
	})
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ versionId, value }) => {
				return (
					projectApi[docType]
						// @ts-expect-error TS not handling this well
						.update(versionId, value)
				)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getDocumentsQueryKey)({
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
function useDeleteDocument({
	// TODO: Make this a mutation parameter instead of a hook parameter
	docType,
	projectId,
}) {
	const queryClient = (0, react_query_1.useQueryClient)()
	const { data: projectApi } = (0, projects_js_1.useSingleProject)({
		projectId,
	})
	// @ts-expect-error Not sure why TS complains here
	return (0, react_query_js_1.filterMutationResult)(
		(0, react_query_1.useMutation)({
			...(0, react_query_js_1.baseMutationOptions)(),
			mutationFn: async ({ docId }) => {
				return projectApi[docType].delete(docId)
			},
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: (0, react_query_js_1.getDocumentsQueryKey)({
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
function usePresetsSelection({ projectId, dataType, lang }) {
	const { data: projectSettings } = (0, projects_js_1.useProjectSettings)({
		projectId,
	})
	const { data: presets } = useManyDocs({
		projectId,
		docType: 'preset',
		lang,
	})
	const presetsSelection = (0, react_1.useMemo)(() => {
		const geometry = dataTypeToGeometry[dataType]
		const defaults = projectSettings.defaultPresets?.[geometry]
		return (0, presets_js_1.getPresetsSelection)(presets, defaults)
	}, [presets, projectSettings.defaultPresets, dataType])
	return presetsSelection
}
