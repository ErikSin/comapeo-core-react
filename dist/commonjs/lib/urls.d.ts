import type { BlobApi, IconApi } from '@comapeo/core'

/**
 * Get a url for a blob based on its BlobId
 */
export declare function getBlobUrl({
	serverOrigin,
	projectId,
	blobId,
}: {
	serverOrigin: string
	projectId: string
	blobId: BlobApi.BlobId
}): string
export declare function getIconUrl({
	serverOrigin,
	iconId,
	projectId,
	mimeBasedOpts,
}: {
	serverOrigin: string
	iconId: string
	projectId: string
	mimeBasedOpts: IconApi.BitmapOpts | IconApi.SvgOpts
}): string
