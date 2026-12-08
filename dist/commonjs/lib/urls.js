'use strict'
// TODO: Move these into a separate "@comapeo/asset-server" module which can
// export them to be imported directly in a client.
//
// NB: The URL construction is fragile right now - it must match the
// implementation in the @comapeo/core fastify plugins
// [blobServerPlugin](https://github.com/digidem/comapeo-core/blob/main/src/fastify-plugins/blobs.js)
// and
// [iconServerPlugin](https://github.com/digidem/comapeo-core/blob/main/src/fastify-plugins/icons.js)
Object.defineProperty(exports, '__esModule', { value: true })
exports.getBlobUrl = getBlobUrl
exports.getIconUrl = getIconUrl
const MIME_TO_EXTENSION = {
	'image/png': '.png',
	'image/svg+xml': '.svg',
}
/**
 * Get a url for a blob based on its BlobId
 */
function getBlobUrl({ serverOrigin, projectId, blobId }) {
	const { driveId, type, variant, name } = blobId
	return `${serverOrigin}/blobs/${projectId}/${driveId}/${type}/${variant}/${name}`
}
function getIconUrl({ serverOrigin, iconId, projectId, mimeBasedOpts }) {
	const mimeExtension = MIME_TO_EXTENSION[mimeBasedOpts.mimeType]
	const pixelDensity =
		mimeBasedOpts.mimeType === 'image/svg+xml' ||
		// if the pixel density is 1, we can omit the density suffix in the resulting url
		// and assume the pixel density is 1 for applicable mime types when using the url
		mimeBasedOpts.pixelDensity === 1
			? undefined
			: mimeBasedOpts.pixelDensity
	return (
		`${serverOrigin}/icons/${projectId}/` +
		constructIconPath({
			pixelDensity,
			size: mimeBasedOpts.size,
			extension: mimeExtension,
			iconId,
		})
	)
}
/**
 * General purpose path builder for an icon
 */
function constructIconPath({ size, pixelDensity, iconId, extension }) {
	if (iconId.length === 0 || size.length === 0 || extension.length === 0) {
		throw new Error('iconId, size, and extension cannot be empty strings')
	}
	let result = `${iconId}/${size}`
	if (typeof pixelDensity === 'number') {
		if (pixelDensity < 1) {
			throw new Error('pixelDensity must be a positive number')
		}
		result += `@${pixelDensity}x`
	}
	result += extension.startsWith('.') ? extension : '.' + extension
	return result
}
