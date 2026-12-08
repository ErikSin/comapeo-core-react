'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.useDataSyncProgress =
	exports.useCreateProject =
	exports.useCreateInviteLink =
	exports.useCreateBlob =
	exports.useConnectSyncServers =
	exports.useChangeMemberRole =
	exports.useCancelInviteLink =
	exports.useAttachmentUrl =
	exports.useAddServerPeer =
	exports.useAcceptInviteLinkRequest =
	exports.InvalidStatusTransitionError =
	exports.MapShareCanceledError =
	exports.getErrorCode =
	exports.MapShareErrorCode =
	exports.DeclineReason =
	exports.useSingleSentMapShare =
	exports.useCancelSentMapShare =
	exports.useSendMapShare =
	exports.useAbortReceivedMapShareDownload =
	exports.useDownloadReceivedMapShare =
	exports.useDeclineReceivedMapShare =
	exports.useSingleReceivedMapShare =
	exports.useManyReceivedMapShares =
	exports.useGetCustomMapInfo =
	exports.useRemoveCustomMapFile =
	exports.useImportCustomMapFile =
	exports.useMapStyleUrl =
	exports.useSingleJoinRequest =
	exports.useSingleInvite =
	exports.useSendInvite =
	exports.useRequestCancelInvite =
	exports.useRejectInvite =
	exports.useManyJoinRequests =
	exports.useManyInvites =
	exports.useCreateJoinRequest =
	exports.useCancelJoinRequest =
	exports.useAcceptInvite =
	exports.useUpdateDocument =
	exports.useSingleDocByVersionId =
	exports.useSingleDocByDocId =
	exports.usePresetsSelection =
	exports.useManyDocs =
	exports.useDeleteDocument =
	exports.useCreateDocument =
	exports.useSetOwnDeviceInfo =
	exports.useSetIsArchiveDevice =
	exports.useOwnDeviceInfo =
	exports.useIsArchiveDevice =
	exports.useClientApi =
	exports.ComapeoCoreProvider =
		void 0
exports.isHTTPError =
	exports.HTTPError =
	exports.useUpdateProjectSettings =
	exports.useSyncState =
	exports.useStopSync =
	exports.useStartSync =
	exports.useSingleProject =
	exports.useSingleMember =
	exports.useSetAutostopDataSyncTimeout =
	exports.useRemoveServerPeer =
	exports.useRemoveMember =
	exports.useProjectSettings =
	exports.useProjectOwnRoleChangeListener =
	exports.useOwnRoleInProject =
	exports.useManyProjects =
	exports.useManyMembers =
	exports.useManyInviteLinks =
	exports.useLeaveProject =
	exports.useImportProjectConfig =
	exports.useImportProjectCategories =
	exports.useIconUrl =
	exports.useExportZipFile =
	exports.useExportGeoJSON =
	exports.useDocumentCreatedBy =
	exports.useDisconnectSyncServers =
	exports.useDenyInviteLinkRequest =
		void 0
var ComapeoCore_js_1 = require('./contexts/ComapeoCore.js')
Object.defineProperty(exports, 'ComapeoCoreProvider', {
	enumerable: true,
	get: function () {
		return ComapeoCore_js_1.ComapeoCoreProvider
	},
})
var client_js_1 = require('./hooks/client.js')
Object.defineProperty(exports, 'useClientApi', {
	enumerable: true,
	get: function () {
		return client_js_1.useClientApi
	},
})
Object.defineProperty(exports, 'useIsArchiveDevice', {
	enumerable: true,
	get: function () {
		return client_js_1.useIsArchiveDevice
	},
})
Object.defineProperty(exports, 'useOwnDeviceInfo', {
	enumerable: true,
	get: function () {
		return client_js_1.useOwnDeviceInfo
	},
})
Object.defineProperty(exports, 'useSetIsArchiveDevice', {
	enumerable: true,
	get: function () {
		return client_js_1.useSetIsArchiveDevice
	},
})
Object.defineProperty(exports, 'useSetOwnDeviceInfo', {
	enumerable: true,
	get: function () {
		return client_js_1.useSetOwnDeviceInfo
	},
})
var documents_js_1 = require('./hooks/documents.js')
Object.defineProperty(exports, 'useCreateDocument', {
	enumerable: true,
	get: function () {
		return documents_js_1.useCreateDocument
	},
})
Object.defineProperty(exports, 'useDeleteDocument', {
	enumerable: true,
	get: function () {
		return documents_js_1.useDeleteDocument
	},
})
Object.defineProperty(exports, 'useManyDocs', {
	enumerable: true,
	get: function () {
		return documents_js_1.useManyDocs
	},
})
Object.defineProperty(exports, 'usePresetsSelection', {
	enumerable: true,
	get: function () {
		return documents_js_1.usePresetsSelection
	},
})
Object.defineProperty(exports, 'useSingleDocByDocId', {
	enumerable: true,
	get: function () {
		return documents_js_1.useSingleDocByDocId
	},
})
Object.defineProperty(exports, 'useSingleDocByVersionId', {
	enumerable: true,
	get: function () {
		return documents_js_1.useSingleDocByVersionId
	},
})
Object.defineProperty(exports, 'useUpdateDocument', {
	enumerable: true,
	get: function () {
		return documents_js_1.useUpdateDocument
	},
})
var invites_js_1 = require('./hooks/invites.js')
Object.defineProperty(exports, 'useAcceptInvite', {
	enumerable: true,
	get: function () {
		return invites_js_1.useAcceptInvite
	},
})
Object.defineProperty(exports, 'useCancelJoinRequest', {
	enumerable: true,
	get: function () {
		return invites_js_1.useCancelJoinRequest
	},
})
Object.defineProperty(exports, 'useCreateJoinRequest', {
	enumerable: true,
	get: function () {
		return invites_js_1.useCreateJoinRequest
	},
})
Object.defineProperty(exports, 'useManyInvites', {
	enumerable: true,
	get: function () {
		return invites_js_1.useManyInvites
	},
})
Object.defineProperty(exports, 'useManyJoinRequests', {
	enumerable: true,
	get: function () {
		return invites_js_1.useManyJoinRequests
	},
})
Object.defineProperty(exports, 'useRejectInvite', {
	enumerable: true,
	get: function () {
		return invites_js_1.useRejectInvite
	},
})
Object.defineProperty(exports, 'useRequestCancelInvite', {
	enumerable: true,
	get: function () {
		return invites_js_1.useRequestCancelInvite
	},
})
Object.defineProperty(exports, 'useSendInvite', {
	enumerable: true,
	get: function () {
		return invites_js_1.useSendInvite
	},
})
Object.defineProperty(exports, 'useSingleInvite', {
	enumerable: true,
	get: function () {
		return invites_js_1.useSingleInvite
	},
})
Object.defineProperty(exports, 'useSingleJoinRequest', {
	enumerable: true,
	get: function () {
		return invites_js_1.useSingleJoinRequest
	},
})
var maps_js_1 = require('./hooks/maps.js')
Object.defineProperty(exports, 'useMapStyleUrl', {
	enumerable: true,
	get: function () {
		return maps_js_1.useMapStyleUrl
	},
})
Object.defineProperty(exports, 'useImportCustomMapFile', {
	enumerable: true,
	get: function () {
		return maps_js_1.useImportCustomMapFile
	},
})
Object.defineProperty(exports, 'useRemoveCustomMapFile', {
	enumerable: true,
	get: function () {
		return maps_js_1.useRemoveCustomMapFile
	},
})
Object.defineProperty(exports, 'useGetCustomMapInfo', {
	enumerable: true,
	get: function () {
		return maps_js_1.useGetCustomMapInfo
	},
})
Object.defineProperty(exports, 'useManyReceivedMapShares', {
	enumerable: true,
	get: function () {
		return maps_js_1.useManyReceivedMapShares
	},
})
Object.defineProperty(exports, 'useSingleReceivedMapShare', {
	enumerable: true,
	get: function () {
		return maps_js_1.useSingleReceivedMapShare
	},
})
Object.defineProperty(exports, 'useDeclineReceivedMapShare', {
	enumerable: true,
	get: function () {
		return maps_js_1.useDeclineReceivedMapShare
	},
})
Object.defineProperty(exports, 'useDownloadReceivedMapShare', {
	enumerable: true,
	get: function () {
		return maps_js_1.useDownloadReceivedMapShare
	},
})
Object.defineProperty(exports, 'useAbortReceivedMapShareDownload', {
	enumerable: true,
	get: function () {
		return maps_js_1.useAbortReceivedMapShareDownload
	},
})
Object.defineProperty(exports, 'useSendMapShare', {
	enumerable: true,
	get: function () {
		return maps_js_1.useSendMapShare
	},
})
Object.defineProperty(exports, 'useCancelSentMapShare', {
	enumerable: true,
	get: function () {
		return maps_js_1.useCancelSentMapShare
	},
})
Object.defineProperty(exports, 'useSingleSentMapShare', {
	enumerable: true,
	get: function () {
		return maps_js_1.useSingleSentMapShare
	},
})
var map_shares_stores_js_1 = require('./lib/map-shares-stores.js')
Object.defineProperty(exports, 'DeclineReason', {
	enumerable: true,
	get: function () {
		return map_shares_stores_js_1.DeclineReason
	},
})
Object.defineProperty(exports, 'MapShareErrorCode', {
	enumerable: true,
	get: function () {
		return map_shares_stores_js_1.MapShareErrorCode
	},
})
Object.defineProperty(exports, 'getErrorCode', {
	enumerable: true,
	get: function () {
		return map_shares_stores_js_1.getErrorCode
	},
})
Object.defineProperty(exports, 'MapShareCanceledError', {
	enumerable: true,
	get: function () {
		return map_shares_stores_js_1.MapShareCanceledError
	},
})
Object.defineProperty(exports, 'InvalidStatusTransitionError', {
	enumerable: true,
	get: function () {
		return map_shares_stores_js_1.InvalidStatusTransitionError
	},
})
var projects_js_1 = require('./hooks/projects.js')
Object.defineProperty(exports, 'useAcceptInviteLinkRequest', {
	enumerable: true,
	get: function () {
		return projects_js_1.useAcceptInviteLinkRequest
	},
})
Object.defineProperty(exports, 'useAddServerPeer', {
	enumerable: true,
	get: function () {
		return projects_js_1.useAddServerPeer
	},
})
Object.defineProperty(exports, 'useAttachmentUrl', {
	enumerable: true,
	get: function () {
		return projects_js_1.useAttachmentUrl
	},
})
Object.defineProperty(exports, 'useCancelInviteLink', {
	enumerable: true,
	get: function () {
		return projects_js_1.useCancelInviteLink
	},
})
Object.defineProperty(exports, 'useChangeMemberRole', {
	enumerable: true,
	get: function () {
		return projects_js_1.useChangeMemberRole
	},
})
Object.defineProperty(exports, 'useConnectSyncServers', {
	enumerable: true,
	get: function () {
		return projects_js_1.useConnectSyncServers
	},
})
Object.defineProperty(exports, 'useCreateBlob', {
	enumerable: true,
	get: function () {
		return projects_js_1.useCreateBlob
	},
})
Object.defineProperty(exports, 'useCreateInviteLink', {
	enumerable: true,
	get: function () {
		return projects_js_1.useCreateInviteLink
	},
})
Object.defineProperty(exports, 'useCreateProject', {
	enumerable: true,
	get: function () {
		return projects_js_1.useCreateProject
	},
})
Object.defineProperty(exports, 'useDataSyncProgress', {
	enumerable: true,
	get: function () {
		return projects_js_1.useDataSyncProgress
	},
})
Object.defineProperty(exports, 'useDenyInviteLinkRequest', {
	enumerable: true,
	get: function () {
		return projects_js_1.useDenyInviteLinkRequest
	},
})
Object.defineProperty(exports, 'useDisconnectSyncServers', {
	enumerable: true,
	get: function () {
		return projects_js_1.useDisconnectSyncServers
	},
})
Object.defineProperty(exports, 'useDocumentCreatedBy', {
	enumerable: true,
	get: function () {
		return projects_js_1.useDocumentCreatedBy
	},
})
Object.defineProperty(exports, 'useExportGeoJSON', {
	enumerable: true,
	get: function () {
		return projects_js_1.useExportGeoJSON
	},
})
Object.defineProperty(exports, 'useExportZipFile', {
	enumerable: true,
	get: function () {
		return projects_js_1.useExportZipFile
	},
})
Object.defineProperty(exports, 'useIconUrl', {
	enumerable: true,
	get: function () {
		return projects_js_1.useIconUrl
	},
})
Object.defineProperty(exports, 'useImportProjectCategories', {
	enumerable: true,
	get: function () {
		return projects_js_1.useImportProjectCategories
	},
})
Object.defineProperty(exports, 'useImportProjectConfig', {
	enumerable: true,
	get: function () {
		return projects_js_1.useImportProjectConfig
	},
})
Object.defineProperty(exports, 'useLeaveProject', {
	enumerable: true,
	get: function () {
		return projects_js_1.useLeaveProject
	},
})
Object.defineProperty(exports, 'useManyInviteLinks', {
	enumerable: true,
	get: function () {
		return projects_js_1.useManyInviteLinks
	},
})
Object.defineProperty(exports, 'useManyMembers', {
	enumerable: true,
	get: function () {
		return projects_js_1.useManyMembers
	},
})
Object.defineProperty(exports, 'useManyProjects', {
	enumerable: true,
	get: function () {
		return projects_js_1.useManyProjects
	},
})
Object.defineProperty(exports, 'useOwnRoleInProject', {
	enumerable: true,
	get: function () {
		return projects_js_1.useOwnRoleInProject
	},
})
Object.defineProperty(exports, 'useProjectOwnRoleChangeListener', {
	enumerable: true,
	get: function () {
		return projects_js_1.useProjectOwnRoleChangeListener
	},
})
Object.defineProperty(exports, 'useProjectSettings', {
	enumerable: true,
	get: function () {
		return projects_js_1.useProjectSettings
	},
})
Object.defineProperty(exports, 'useRemoveMember', {
	enumerable: true,
	get: function () {
		return projects_js_1.useRemoveMember
	},
})
Object.defineProperty(exports, 'useRemoveServerPeer', {
	enumerable: true,
	get: function () {
		return projects_js_1.useRemoveServerPeer
	},
})
Object.defineProperty(exports, 'useSetAutostopDataSyncTimeout', {
	enumerable: true,
	get: function () {
		return projects_js_1.useSetAutostopDataSyncTimeout
	},
})
Object.defineProperty(exports, 'useSingleMember', {
	enumerable: true,
	get: function () {
		return projects_js_1.useSingleMember
	},
})
Object.defineProperty(exports, 'useSingleProject', {
	enumerable: true,
	get: function () {
		return projects_js_1.useSingleProject
	},
})
Object.defineProperty(exports, 'useStartSync', {
	enumerable: true,
	get: function () {
		return projects_js_1.useStartSync
	},
})
Object.defineProperty(exports, 'useStopSync', {
	enumerable: true,
	get: function () {
		return projects_js_1.useStopSync
	},
})
Object.defineProperty(exports, 'useSyncState', {
	enumerable: true,
	get: function () {
		return projects_js_1.useSyncState
	},
})
Object.defineProperty(exports, 'useUpdateProjectSettings', {
	enumerable: true,
	get: function () {
		return projects_js_1.useUpdateProjectSettings
	},
})
var http_js_1 = require('./lib/http.js')
Object.defineProperty(exports, 'HTTPError', {
	enumerable: true,
	get: function () {
		return http_js_1.HTTPError
	},
})
Object.defineProperty(exports, 'isHTTPError', {
	enumerable: true,
	get: function () {
		return http_js_1.isHTTPError
	},
})
